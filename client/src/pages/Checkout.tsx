import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import { 
  Check, 
  MapPin, 
  CreditCard, 
  Package,
  Plus,
} from "lucide-react";
import type { Address, CartItem, Product } from "@shared/schema";

type CartItemWithProduct = CartItem & { product: Product };

declare global {
  interface Window {
    Razorpay: any;
  }
}

export default function Checkout() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedAddress, setSelectedAddress] = useState<string>("");
  const [showAddAddress, setShowAddAddress] = useState(false);
  const [newAddress, setNewAddress] = useState({
    name: "",
    phone: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    pincode: "",
    country: "India",
  });

  const { data: cartItems = [], isLoading: cartLoading } = useQuery<CartItemWithProduct[]>({
    queryKey: ["/api/cart"],
  });

  const { data: addresses = [], isLoading: addressLoading } = useQuery<Address[]>({
    queryKey: ["/api/addresses"],
  });

  useEffect(() => {
    if (addresses.length > 0 && !selectedAddress) {
      const defaultAddr = addresses.find(a => a.isDefault) || addresses[0];
      setSelectedAddress(defaultAddr.id);
    }
  }, [addresses, selectedAddress]);

  const addAddressMutation = useMutation({
    mutationFn: async () => {
      return await apiRequest("POST", "/api/addresses", newAddress);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/addresses"] });
      setShowAddAddress(false);
      setNewAddress({
        name: "",
        phone: "",
        addressLine1: "",
        addressLine2: "",
        city: "",
        state: "",
        pincode: "",
        country: "India",
      });
      toast({
        title: "Address added",
        description: "New address has been saved",
      });
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to add address",
        variant: "destructive",
      });
    },
  });

  const createOrderMutation = useMutation({
    mutationFn: async () => {
      return await apiRequest("POST", "/api/orders", {
        addressId: selectedAddress,
      });
    },
    onSuccess: async (data: any) => {
      // Initialize Razorpay payment
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID || "",
        amount: data.amount,
        currency: "INR",
        name: "SMEMART",
        description: "Order Payment",
        order_id: data.razorpayOrderId,
        handler: async function (response: any) {
          try {
            await apiRequest("POST", "/api/orders/verify", {
              orderId: data.orderId,
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
            });
            
            queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
            queryClient.invalidateQueries({ queryKey: ["/api/orders"] });
            
            toast({
              title: "Order placed successfully!",
              description: "Thank you for your purchase",
            });
            
            setLocation("/orders");
          } catch (error) {
            toast({
              title: "Payment verification failed",
              description: "Please contact support",
              variant: "destructive",
            });
          }
        },
        prefill: {
          name: addresses.find(a => a.id === selectedAddress)?.name,
          contact: addresses.find(a => a.id === selectedAddress)?.phone,
        },
        theme: {
          color: "#3b82f6",
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to create order",
        variant: "destructive",
      });
    },
  });

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  if (cartLoading || addressLoading) {
    return (
      <div className="max-w-7xl mx-auto p-6">
        <Skeleton className="h-10 w-48 mb-6" />
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Skeleton className="h-64 w-full" />
          </div>
          <Skeleton className="h-64 w-full" />
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    setLocation("/cart");
    return null;
  }

  const subtotal = cartItems.reduce(
    (sum, item) => sum + Number(item.product.price) * item.quantity,
    0
  );
  const deliveryFee = subtotal >= 500 ? 0 : 50;
  const total = subtotal + deliveryFee;

  const steps = [
    { number: 1, title: "Address", icon: MapPin },
    { number: 2, title: "Review", icon: Package },
    { number: 3, title: "Payment", icon: CreditCard },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto p-4 md:p-6">
        <h1 className="text-3xl font-bold mb-8">Checkout</h1>

        {/* Progress Steps */}
        <div className="mb-12">
          <div className="flex items-center justify-center gap-4 md:gap-8">
            {steps.map((step, idx) => (
              <div key={step.number} className="flex items-center gap-4">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      currentStep >= step.number
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {currentStep > step.number ? (
                      <Check className="h-6 w-6" />
                    ) : (
                      <step.icon className="h-6 w-6" />
                    )}
                  </div>
                  <span className="text-sm font-medium mt-2 hidden md:block">
                    {step.title}
                  </span>
                </div>
                {idx < steps.length - 1 && (
                  <div className={`w-12 md:w-24 h-1 ${
                    currentStep > step.number ? "bg-primary" : "bg-muted"
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {/* Step 1: Address */}
            {currentStep === 1 && (
              <div>
                <h2 className="text-2xl font-semibold mb-6">Select Delivery Address</h2>
                
                {addresses.length === 0 && !showAddAddress && (
                  <Card>
                    <CardContent className="p-8 text-center">
                      <MapPin className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                      <p className="text-muted-foreground mb-4">No saved addresses</p>
                      <Button onClick={() => setShowAddAddress(true)} data-testid="button-add-first-address">
                        <Plus className="h-4 w-4 mr-2" />
                        Add Address
                      </Button>
                    </CardContent>
                  </Card>
                )}

                {!showAddAddress && addresses.length > 0 && (
                  <>
                    <RadioGroup value={selectedAddress} onValueChange={setSelectedAddress}>
                      <div className="space-y-4">
                        {addresses.map((addr) => (
                          <Card key={addr.id} className="hover-elevate">
                            <CardContent className="p-4">
                              <div className="flex items-start gap-3">
                                <RadioGroupItem value={addr.id} id={addr.id} data-testid={`radio-address-${addr.id}`} />
                                <label htmlFor={addr.id} className="flex-1 cursor-pointer">
                                  <div className="font-semibold mb-1">{addr.name}</div>
                                  <div className="text-sm text-muted-foreground">
                                    {addr.addressLine1}
                                    {addr.addressLine2 && `, ${addr.addressLine2}`}
                                    <br />
                                    {addr.city}, {addr.state} - {addr.pincode}
                                    <br />
                                    Phone: {addr.phone}
                                  </div>
                                </label>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </RadioGroup>
                    <Button
                      variant="outline"
                      className="mt-4"
                      onClick={() => setShowAddAddress(true)}
                      data-testid="button-add-new-address"
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Add New Address
                    </Button>
                  </>
                )}

                {showAddAddress && (
                  <Card>
                    <CardContent className="p-6">
                      <h3 className="font-semibold mb-4">Add New Address</h3>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="name">Full Name *</Label>
                          <Input
                            id="name"
                            value={newAddress.name}
                            onChange={(e) => setNewAddress({ ...newAddress, name: e.target.value })}
                            data-testid="input-address-name"
                          />
                        </div>
                        <div>
                          <Label htmlFor="phone">Phone *</Label>
                          <Input
                            id="phone"
                            value={newAddress.phone}
                            onChange={(e) => setNewAddress({ ...newAddress, phone: e.target.value })}
                            data-testid="input-address-phone"
                          />
                        </div>
                        <div className="md:col-span-2">
                          <Label htmlFor="line1">Address Line 1 *</Label>
                          <Input
                            id="line1"
                            value={newAddress.addressLine1}
                            onChange={(e) => setNewAddress({ ...newAddress, addressLine1: e.target.value })}
                            data-testid="input-address-line1"
                          />
                        </div>
                        <div className="md:col-span-2">
                          <Label htmlFor="line2">Address Line 2</Label>
                          <Input
                            id="line2"
                            value={newAddress.addressLine2}
                            onChange={(e) => setNewAddress({ ...newAddress, addressLine2: e.target.value })}
                            data-testid="input-address-line2"
                          />
                        </div>
                        <div>
                          <Label htmlFor="city">City *</Label>
                          <Input
                            id="city"
                            value={newAddress.city}
                            onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                            data-testid="input-address-city"
                          />
                        </div>
                        <div>
                          <Label htmlFor="state">State *</Label>
                          <Input
                            id="state"
                            value={newAddress.state}
                            onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })}
                            data-testid="input-address-state"
                          />
                        </div>
                        <div>
                          <Label htmlFor="pincode">Pincode *</Label>
                          <Input
                            id="pincode"
                            value={newAddress.pincode}
                            onChange={(e) => setNewAddress({ ...newAddress, pincode: e.target.value })}
                            data-testid="input-address-pincode"
                          />
                        </div>
                      </div>
                      <div className="flex gap-3 mt-6">
                        <Button
                          onClick={() => addAddressMutation.mutate()}
                          disabled={
                            !newAddress.name ||
                            !newAddress.phone ||
                            !newAddress.addressLine1 ||
                            !newAddress.city ||
                            !newAddress.state ||
                            !newAddress.pincode ||
                            addAddressMutation.isPending
                          }
                          data-testid="button-save-address"
                        >
                          Save Address
                        </Button>
                        <Button
                          variant="outline"
                          onClick={() => setShowAddAddress(false)}
                          data-testid="button-cancel-address"
                        >
                          Cancel
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {addresses.length > 0 && !showAddAddress && (
                  <Button
                    className="mt-6"
                    onClick={() => setCurrentStep(2)}
                    disabled={!selectedAddress}
                    data-testid="button-continue-to-review"
                  >
                    Continue to Review
                  </Button>
                )}
              </div>
            )}

            {/* Step 2: Review */}
            {currentStep === 2 && (
              <div>
                <h2 className="text-2xl font-semibold mb-6">Review Your Order</h2>
                
                <Card className="mb-6">
                  <CardContent className="p-6">
                    <h3 className="font-semibold mb-3">Delivery Address</h3>
                    {addresses.find(a => a.id === selectedAddress) && (
                      <div className="text-muted-foreground">
                        <p className="font-semibold text-foreground">
                          {addresses.find(a => a.id === selectedAddress)?.name}
                        </p>
                        <p>{addresses.find(a => a.id === selectedAddress)?.addressLine1}</p>
                        {addresses.find(a => a.id === selectedAddress)?.addressLine2 && (
                          <p>{addresses.find(a => a.id === selectedAddress)?.addressLine2}</p>
                        )}
                        <p>
                          {addresses.find(a => a.id === selectedAddress)?.city},{" "}
                          {addresses.find(a => a.id === selectedAddress)?.state} -{" "}
                          {addresses.find(a => a.id === selectedAddress)?.pincode}
                        </p>
                        <p>Phone: {addresses.find(a => a.id === selectedAddress)?.phone}</p>
                      </div>
                    )}
                    <Button
                      variant="link"
                      className="mt-2 p-0 h-auto"
                      onClick={() => setCurrentStep(1)}
                      data-testid="button-change-address"
                    >
                      Change Address
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold mb-4">Order Items</h3>
                    <div className="space-y-4">
                      {cartItems.map((item) => (
                        <div key={item.id} className="flex gap-4">
                          <div className="w-16 h-16 bg-muted rounded-md overflow-hidden shrink-0">
                            {item.product.imageUrl ? (
                              <img
                                src={item.product.imageUrl}
                                alt={item.product.name}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-xs text-muted-foreground">
                                No Image
                              </div>
                            )}
                          </div>
                          <div className="flex-1">
                            <h4 className="font-medium">{item.product.name}</h4>
                            <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                            <p className="font-mono font-semibold">
                              ₹{(Number(item.product.price) * item.quantity).toLocaleString()}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <div className="flex gap-3 mt-6">
                  <Button onClick={() => setCurrentStep(3)} data-testid="button-proceed-to-payment">
                    Proceed to Payment
                  </Button>
                  <Button variant="outline" onClick={() => setCurrentStep(1)} data-testid="button-back-to-address">
                    Back
                  </Button>
                </div>
              </div>
            )}

            {/* Step 3: Payment */}
            {currentStep === 3 && (
              <div>
                <h2 className="text-2xl font-semibold mb-6">Payment</h2>
                
                <Card className="mb-6">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4 mb-4">
                      <img
                        src="https://razorpay.com/assets/razorpay-glyph.svg"
                        alt="Razorpay"
                        className="h-8"
                      />
                      <div>
                        <h3 className="font-semibold">Secure Payment with Razorpay</h3>
                        <p className="text-sm text-muted-foreground">
                          Pay securely using UPI, Cards, NetBanking, and more
                        </p>
                      </div>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      ✓ 100% Secure Payment<br />
                      ✓ All major payment methods accepted<br />
                      ✓ Instant payment confirmation
                    </div>
                  </CardContent>
                </Card>

                <div className="flex gap-3">
                  <Button
                    size="lg"
                    onClick={() => createOrderMutation.mutate()}
                    disabled={createOrderMutation.isPending}
                    data-testid="button-place-order"
                  >
                    Place Order & Pay ₹{total.toLocaleString()}
                  </Button>
                  <Button variant="outline" onClick={() => setCurrentStep(2)} data-testid="button-back-to-review">
                    Back
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div>
            <Card className="sticky top-4">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-6">Order Summary</h3>

                <div className="space-y-3 mb-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-mono">₹{subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Delivery</span>
                    <span className="font-mono">
                      {deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}
                    </span>
                  </div>
                </div>

                <Separator className="my-4" />

                <div className="flex justify-between">
                  <span className="text-lg font-semibold">Total</span>
                  <span className="text-2xl font-mono font-bold" data-testid="text-checkout-total">
                    ₹{total.toLocaleString()}
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
