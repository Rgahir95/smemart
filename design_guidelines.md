# SMEMART E-Commerce Design Guidelines

## Design Approach
**Reference-Based Approach** drawing from leading e-commerce platforms: Amazon's information density + Flipkart's vibrant Indian aesthetic + Shopify's clean product presentation. This creates a familiar, trustworthy shopping experience optimized for conversion.

## Core Design Principles
- **Trust Through Familiarity**: Leverage proven e-commerce patterns users expect
- **Visual Product Focus**: Large, high-quality imagery drives purchase decisions
- **Efficient Information Hierarchy**: Quick access to product details, pricing, and actions
- **Conversion-Optimized**: Clear CTAs, visible cart status, seamless checkout flow

## Color Palette

### Primary Colors (Dark Mode)
- **Brand Primary**: 220 85% 55% (vibrant blue - trust and reliability)
- **Background Base**: 220 15% 12% (deep charcoal)
- **Surface**: 220 12% 18% (elevated card backgrounds)
- **Border/Divider**: 220 10% 25% (subtle separators)

### Primary Colors (Light Mode)
- **Brand Primary**: 220 85% 50% (consistent blue)
- **Background Base**: 0 0% 98% (soft white)
- **Surface**: 0 0% 100% (pure white cards)
- **Border/Divider**: 220 10% 88% (light separators)

### Accent Colors (Both Modes)
- **Success/In Stock**: 142 70% 45% (green)
- **Warning/Limited Stock**: 38 92% 50% (amber/orange)
- **Error/Out of Stock**: 0 72% 51% (red)
- **Discount Tag**: 350 85% 48% (vibrant red for deals)

### Text Colors
- Dark Mode: Primary 0 0% 95%, Secondary 0 0% 70%, Muted 0 0% 50%
- Light Mode: Primary 220 15% 15%, Secondary 220 10% 40%, Muted 220 8% 55%

## Typography

### Font Families
- **Primary (UI/Body)**: 'Inter' via Google Fonts - exceptional readability for product info
- **Display (Headings)**: 'Poppins' via Google Fonts - friendly, modern for category headers
- **Numeric (Prices)**: 'JetBrains Mono' via Google Fonts - clear, authoritative pricing

### Type Scale
- Hero Heading: text-5xl md:text-6xl font-bold (Poppins)
- Category Heading: text-3xl md:text-4xl font-semibold (Poppins)
- Product Title: text-xl font-medium (Inter)
- Product Price: text-2xl md:text-3xl font-bold (JetBrains Mono)
- Body Text: text-base leading-relaxed (Inter)
- Small/Meta: text-sm text-muted (Inter)

## Layout System

### Spacing Primitives
Consistent use of: **2, 4, 6, 8, 12, 16, 20, 24** (Tailwind units)
- Card padding: p-4 md:p-6
- Section spacing: py-12 md:py-20
- Grid gaps: gap-4 md:gap-6
- Element margins: mb-6, mt-8, etc.

### Container Strategy
- Full-width: max-w-[1400px] mx-auto (wider for product grids)
- Content: max-w-7xl mx-auto
- Checkout: max-w-6xl mx-auto (focused flow)
- Forms: max-w-md (optimal input width)

### Grid Patterns
- Product Grid: grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5
- Category Cards: grid-cols-2 md:grid-cols-4 lg:grid-cols-6
- Checkout Steps: Single column with side summary on lg:
- Reviews: grid-cols-1 md:grid-cols-2

## Component Library

### Navigation
- **Sticky Top Nav**: Logo left, search center (prominent), cart/account right with badge counts
- **Category Bar**: Horizontal scroll on mobile, full width on desktop with dropdown menus
- **Breadcrumbs**: All product/category pages for easy navigation back
- **Mobile**: Bottom tab bar (Home, Categories, Cart, Account)

### Product Components
- **Product Card**: Image (4:5 ratio), title (2 lines clamp), price (bold), rating stars, quick view button, wishlist icon
- **Quick View Modal**: Image carousel, key specs, add to cart without leaving browse
- **Product Gallery**: Main image + thumbnail strip, zoom on hover/click, 360° view badge if available
- **Specification Table**: Striped rows, collapsible sections for lengthy specs

### Shopping Experience
- **Cart Drawer**: Slide from right, product thumbnails, quantity steppers, running total, proceed to checkout CTA
- **Filters Sidebar**: Collapsible on mobile, sticky on desktop, checkboxes for multi-select, price range slider, clear all option
- **Search Results**: Autocomplete suggestions, recent searches, trending products, category quick filters

### Checkout Flow
- **Progress Indicator**: 4 steps (Cart → Address → Payment → Confirmation) with clear visual progression
- **Address Cards**: Saved addresses with edit/delete, add new with prominent button
- **Payment Section**: Razorpay logo, secure badges, accepted payment methods icons
- **Order Summary**: Sticky on desktop, collapsible on mobile, itemized breakdown

### Admin Dashboard
- **Product Management Table**: Sortable columns, bulk actions, inline edit, stock indicators
- **Add Product Form**: Multi-step (Details → Images → Pricing → Inventory), image upload with preview
- **Analytics Cards**: Revenue, orders, products, visitors with trend indicators
- **Order Management**: Status pipeline view (Pending → Processing → Shipped → Delivered)

### Reviews & Ratings
- **Rating Summary**: Star distribution bar chart, verified purchase percentage
- **Review Card**: User avatar, name, rating stars, date, helpful votes, verified badge
- **Write Review**: Star selector, title + detailed review, image upload capability

## Interaction Patterns

### Micro-interactions
- **Add to Cart**: Scale animation + cart badge pulse
- **Wishlist Toggle**: Heart fill animation
- **Product Card Hover**: Subtle lift (translate-y-1), shadow increase
- **Price Changes**: Brief highlight animation when filters update

### Loading States
- **Product Grid**: Skeleton cards matching final layout
- **Images**: Blur-up progressive loading, shimmer effect
- **Checkout**: Step-by-step loading, success checkmarks

## Images

### Hero Section
**Large hero banner** (full-width, 70vh on desktop, 50vh mobile):
- **Primary Image**: Lifestyle shot of curated products arranged attractively on clean surface with subtle shadows
- **Treatment**: Subtle gradient overlay (bottom to top, dark mode: black to transparent, light mode: white to transparent) ensuring text readability
- **Position**: Left or center-aligned content (heading + subheading + CTA button)
- **Style**: Professional e-commerce photography, bright and inviting, HD quality

### Category Images
- **Style**: Clean product photography on neutral backgrounds
- **Ratio**: 1:1 square thumbnails for category tiles
- **Content**: Representative products for each category (electronics, fashion, home, etc.)

### Product Images
- **Main Gallery**: Multiple angles, lifestyle context shots, detail close-ups
- **Ratio**: 4:5 portrait for consistency across grid
- **Quality**: High-resolution, professional lighting, white/subtle background
- **Placement**: Product detail pages, cart items (thumbnails), order history

### Trust & Social Proof
- **Payment Logos**: Razorpay, card networks, UPI in footer
- **Delivery Partners**: Courier service logos in shipping section
- **Customer Photos**: Real user-submitted images in reviews (if available)

### Icons
**Heroicons** (outline for navigation, solid for actions):
- Shopping cart, heart (wishlist), user, search, filter, star (ratings), truck (delivery), check (verified), tag (deals)

## Accessibility & Responsive Behavior
- **Dark Mode**: Complete implementation across all components with proper contrast ratios (WCAG AAA)
- **Focus States**: Visible ring-2 ring-primary ring-offset-2 on all interactive elements
- **Mobile**: Touch-friendly targets (min 44px), bottom sheet filters, simplified navigation
- **Forms**: Clear labels, error states with icons, success confirmation
- **Semantic HTML**: Proper heading hierarchy, ARIA labels for icon buttons, alt text for all product images