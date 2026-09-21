# New Pages Documentation

## Overview
This document describes all the new pages created for the Jyoti Umbrella website, including their features, routes, and functionality.

---

## 📄 Pages Created

### 1. **Products Page** (`/products`)
**File:** `src/app/products/page.tsx`

**Features:**
- Grid view of all product categories (8 categories total)
- Interactive filter system by product tags (All, Performance, Everyday, Commuter, Sport, etc.)
- Each category card displays:
  - Color preview bar with gradient
  - Category ID and tag badge
  - Category name and headline
  - Description
  - Key specifications (first 2 specs)
  - Product count
  - Hover effects with shadow and translation
- Responsive grid layout (1/2/3 columns)
- CTA section for customer inquiries

**Route:** `/products`

---

### 2. **Category Detail Page** (`/products/[slug]`)
**File:** `src/app/products/[slug]/page.tsx`

**Features:**
- Dynamic route based on category slug
- Hero section with:
  - Breadcrumb navigation (back to products)
  - Category ID badge and tag
  - Full category information
  - All specifications displayed as cards
  - Product count indicator
- Mock product grid (4 columns responsive)
  - Product name, price, features
  - "View Details" button for each product
- Related categories section (3 suggestions)
- 404 handling for invalid slugs

**Route Examples:**
- `/products/automatic-umbrellas`
- `/products/compact-umbrellas`
- `/products/golf-umbrellas`
- etc.

---

### 3. **Blogs Page** (`/blogs`)
**File:** `src/app/blogs/page.tsx`

**Features:**
- Hero section with search functionality
- Featured article card (large format with image)
- Grid view of all blog articles
- Search filter (filters by title and excerpt)
- Each blog card displays:
  - Featured image with hover scale effect
  - Publication date
  - Title (line-clamp 2)
  - Excerpt (line-clamp 3)
  - "Read More" link
- Newsletter subscription CTA section
- Responsive grid layout (1/2/3 columns)

**Route:** `/blogs`

---

### 4. **Blog Detail Page** (`/blogs/[slug]`)
**File:** `src/app/blogs/[slug]/page.tsx`

**Features:**
- Dynamic route based on blog slug
- Full article layout with:
  - Breadcrumb navigation (back to blogs)
  - Publication date, read time, share button
  - Large hero title and excerpt
  - Featured image (600px height)
  - Full article content with rich typography
  - Sample content sections (Introduction, Key Considerations, Expert Recommendations, Conclusion)
  - Topic tags
- Related articles section (3 articles)
- CTA to explore products
- 404 handling for invalid slugs

**Route Examples:**
- `/blogs/cleaning-tips-for-home`
- `/blogs/how-to-choose-the-right-umbrella`

---

### 5. **404 Not Found Page**
**File:** `src/app/not-found.tsx`

**Features:**
- Centered layout with gradient background
- Large "404" text with gradient effect
- Helpful error message
- Two action buttons:
  - "Go Home" - Returns to homepage
  - "Go Back" - Browser back navigation
- Responsive design

**Route:** Automatic for all invalid URLs

---

## 🧭 Updated Navbar

**File:** `src/components/Navbar.tsx`

**New Features:**

### Desktop Navigation
1. **Products Dropdown Menu**
   - "All Categories" → `/products`
   - "3D Showcase" → `/#product-categories`
   - Hover-activated dropdown

2. **Journal Dropdown Menu**
   - "All Articles" → `/blogs`
   - "Featured Stories" → `/#blogs`
   - Hover-activated dropdown

3. Updated internal links to use `/#section-id` format for homepage sections

### Mobile Navigation
- Collapsible sections for Products and Journal
- Left-aligned layout
- Section headers with uppercase labels
- Improved spacing and visual hierarchy

---

## 🎨 Design System

### Color Palette
- **Primary:** `#ed2690` (Pink/Magenta)
- **Primary Dark:** `#c71f7a`
- **Text:** `#09090b` (Zinc-900)
- **Background:** Gradient from `zinc-50` via `white` to `zinc-100`
- **Borders:** `zinc-200`

### Typography
- **Headings:** Black weight (900), tight leading
- **Body:** Regular weight (400), relaxed leading
- **Labels:** Mono font, uppercase, wide tracking

### Components
- **Cards:** Rounded-2xl, border, shadow on hover
- **Buttons:** Rounded-full, bold uppercase, tracking-wider
- **Badges:** Rounded-full, small text, bold
- **Inputs:** Rounded-2xl, focus ring on primary color

---

## 📊 Data Structure

### Product Categories
**Source:** `src/data/productCategoriesData.ts`
```typescript
interface ProductCategory {
  id: string;
  name: string;
  slug: string;
  headline: string;
  description: string;
  specs: string[];
  productCount: number;
  link: string;
  tag: string;
  theme: UmbrellaTheme;
}
```

### Blogs
**Source:** `src/data/blogs.json`
```json
{
  "id": number,
  "slug": string,
  "title": string,
  "excerpt": string,
  "date": string,
  "image": string,
  "content": string
}
```

---

## 🚀 Navigation Flow

### From Homepage:
1. Click "Products" dropdown → "All Categories" → `/products`
2. Click "Journal" dropdown → "All Articles" → `/blogs`
3. Click navbar "Products" → See dropdown with options
4. Click navbar "Journal" → See dropdown with options

### From Products Page:
1. Click any category card → `/products/[slug]`
2. Use filter buttons to filter by tag
3. Click "Contact Us" → `#cta` section

### From Category Detail Page:
1. Click "Back to Categories" → `/products`
2. Click related category → `/products/[slug]`
3. Click product "View Details" button (currently styled only)

### From Blogs Page:
1. Click featured article → `/blogs/[slug]`
2. Click any blog card → `/blogs/[slug]`
3. Use search bar to filter articles
4. Subscribe to newsletter (form styled only)

### From Blog Detail Page:
1. Click "Back to Journal" → `/blogs`
2. Click related article → `/blogs/[slug]`
3. Click "View Collection" → `/products`

---

## 🔧 Technical Implementation

### Routing
- Uses Next.js 13+ App Router
- Dynamic routes with `[slug]` parameter
- Server Components with `use()` hook for async params
- 404 handling with `notFound()` function

### State Management
- Local component state with `useState`
- Filter functionality for products and blogs
- Dropdown menu state for navbar

### Styling
- Tailwind CSS utility classes
- Custom gradients and shadows
- Hover and transition effects
- Responsive breakpoints (md, lg)

### Components
- Lucide React icons
- Next.js `<Link>` for routing
- Next.js `<Image>` for optimized images
- Client components (`"use client"`)

---

## 📱 Responsive Design

### Breakpoints
- **Mobile:** < 768px (1 column)
- **Tablet:** 768px - 1024px (2 columns)
- **Desktop:** > 1024px (3-4 columns)

### Mobile Optimizations
- Hamburger menu for navigation
- Collapsible dropdown sections
- Stacked layout for cards
- Adjusted padding and font sizes

---

## ✅ Testing Checklist

### Products Page
- [ ] All 8 categories display correctly
- [ ] Filter buttons work for all tags
- [ ] Category cards are clickable and route correctly
- [ ] Hover effects work smoothly
- [ ] Responsive grid adjusts properly

### Category Detail Page
- [ ] Dynamic slug routing works
- [ ] Back button navigates to `/products`
- [ ] All category information displays
- [ ] Mock products grid renders
- [ ] Related categories show different categories
- [ ] Invalid slugs show 404

### Blogs Page
- [ ] Featured article displays
- [ ] Search functionality filters correctly
- [ ] All blog cards display
- [ ] Images load properly
- [ ] Newsletter section visible

### Blog Detail Page
- [ ] Dynamic slug routing works
- [ ] Back button navigates to `/blogs`
- [ ] Full article content renders
- [ ] Related articles show different posts
- [ ] Invalid slugs show 404

### Navbar
- [ ] Products dropdown shows on hover
- [ ] Journal dropdown shows on hover
- [ ] Mobile menu opens/closes
- [ ] All links navigate correctly
- [ ] Scroll behavior updates navbar style

---

## 🔮 Future Enhancements

### Recommended Features
1. **Products:**
   - Real product database/API
   - Individual product detail pages
   - Add to cart functionality
   - Product comparison feature
   - Size and color variations

2. **Blogs:**
   - Category/tag filtering
   - Author profiles
   - Comment system
   - Social sharing functionality
   - Related articles algorithm
   - Reading progress indicator

3. **Search:**
   - Global search across products and blogs
   - Search suggestions/autocomplete
   - Search analytics

4. **User Features:**
   - Account creation
   - Wishlist/favorites
   - Order history
   - Newsletter preferences

5. **CMS Integration:**
   - Connect to headless CMS (Strapi, Sanity, Contentful)
   - Admin panel for content management
   - Real-time updates

---

## 📞 Support

For questions or issues with these pages, refer to:
- Product data: `src/data/productCategoriesData.ts`
- Blog data: `src/data/blogs.json`
- Navbar component: `src/components/Navbar.tsx`
- Next.js documentation: https://nextjs.org/docs

---

**Last Updated:** September 21, 2026
**Version:** 1.0.0
