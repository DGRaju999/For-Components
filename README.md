# React Components Library

A comprehensive **React component library** built with [Next.js](https://nextjs.org) and [Contentful CMS](https://www.contentful.com). This project provides a set of reusable building blocks and design tokens that enable rapid development of complex components and pages.

## 📋 Project Overview

This repository is designed for building scalable, maintainable React components using:

- **Building Blocks**: Pre-built, typed UI primitives (Heading, CTA, Badge, etc.)
- **Type System**: Fully typed component models from Contentful
- **Design Tokens**: Tailwind CSS class mappings for consistent styling
- **Next.js Infrastructure**: Modern React development with SSR and optimization

The external team should use the existing building blocks to compose larger, feature-rich components and pages.

---

## 📁 Project Structure

```
/components
├── /contentful          # Contentful-specific components
│   ├── AreaHeading.tsx  # Main heading area component
│   ├── Cards.tsx        # Card layout component
│   ├── Feature.tsx      # Feature component
│   ├── RichTextRenderer.tsx # Rich text rendering
│   ├── /blocks          # ✨ BUILDING BLOCKS (USE THESE!)
│   │   ├── GenericHeading.tsx
│   │   ├── GenericCta.tsx
│   │   ├── GenericBadge.tsx
│   │   ├── GenericCard.tsx
│   │   ├── MediaImage.tsx
│   │   ├── MediaVideo.tsx
│   │   ├── Description.tsx
│   └── /styles          # Design tokens & styling utilities
│       ├── tokens.json  # Tailwind class mappings
│       └── ConvertStyles.ts
├── /types               # TypeScript type definitions
│   └── models.ts        # Contentful content models (auto-generated)
└── /ui                  # Core utilities
    ├── mapper.tsx
    └── registry.ts
```

---

## 🧩 Building Blocks (Foundation)

The `/components/contentful/blocks` folder contains pre-built, reusable components that should be **used** to build larger components. Each block is fully typed and ready to use.

### Available Building Blocks

| Block              | Purpose                                         | Location                    |
| ------------------ | ----------------------------------------------- | --------------------------- |
| **GenericHeading** | Flexible heading component with multiple levels | `blocks/GenericHeading.tsx` |
| **GenericCta**     | Call-to-action button with styling variants     | `blocks/GenericCta.tsx`     |
| **GenericBadge**   | Badge/tag component for labels                  | `blocks/GenericBadge.tsx`   |
| **GenericCard**    | Card wrapper with flexible content              | `blocks/GenericCard.tsx`    |
| **MediaImage**     | Optimized image component                       | `blocks/MediaImage.tsx`     |
| **MediaVideo**     | Video embed wrapper                             | `blocks/MediaVideo.tsx`     |
| **Description**    | Text/description block                          | `blocks/Description.tsx`    |

---

## 📝 Type System (`/components/types`)

All components are **fully typed** using TypeScript interfaces defined in `/components/types/models.ts`.

### Key Type Definitions

```typescript
// Access from: /components/types/models.ts
export interface ContentfulEntry {
  sys: { id: string; type: string; ... };
  fields: Record<string, any>;
}

export interface RichTextDocument {
  nodeType: string;
  data: Record<string, any>;
  content: RichTextNode[];
}
```

### When Building Components

1. **Import the types** you need from `components/types/models.ts`
2. **Type your props** using Contentful-based interfaces
3. **Use building blocks** with their proper type signatures

Example:

```typescript
import { GenericCta, GenericHeading, GenericBadge } from '@/components/contentful/blocks';
import { ContentfulEntry, RichTextDocument } from '@/components/types/models';

interface MyComponentProps {
  heading: ContentfulEntry;
  description: RichTextDocument;
  ctaButton: ContentfulEntry;
}

export function MyComponent({ heading, description, ctaButton }: MyComponentProps) {
  return (
    <>
      <GenericHeading {...heading.fields} />
      <Description content={description} />
      <GenericCta {...ctaButton.fields} />
    </>
  );
}
```

---

## 🎨 Design Tokens (`/components/contentful/styles`)

**Centralized styling** using configuration-driven Tailwind CSS classes in `tokens.json`.

### tokens.json Structure

The design tokens file contains predefined Tailwind class mappings organized by component type:

```json
{
  "button": {
    "base": "inline-flex items-center justify-center...",
    "color": {
      "primary": "bg-red-500 hover:bg-red-600...",
      "secondary": "bg-blue-500...",
      "ghost": "bg-transparent..."
    },
    "size": {
      "xs": "px-2 py-1...",
      "sm": "px-3 py-1.5...",
      "md": "px-4 py-2...",
      "lg": "px-6 py-3...",
      "xl": "px-8 py-3.5..."
    }
  },
  "text": {
    "heading": {
      "h1": "text-4xl font-bold...",
      "h2": "text-3xl font-semibold...",
      "h3": "text-2xl font-semibold..."
    },
    "body": { "sm": "text-sm...", "md": "text-base..." }
  }
}
```

### How to Use Design Tokens

Use the `ConvertStyles.ts` utility to map token keys to Tailwind classes:

```typescript
import { getStyleClasses } from '@/components/contentful/styles/ConvertStyles';

// Apply token styles
const buttonClasses = getStyleClasses('button', 'primary', 'lg');
// Result: "inline-flex items-center justify-center... bg-red-500 hover:bg-red-600... px-6 py-3..."

<button className={buttonClasses}>Click Me</button>
```

**Benefits:**

- ✅ Consistent styling across components
- ✅ Easy theme updates (edit tokens.json once, updates everywhere)
- ✅ No hardcoded Tailwind classes in components
- ✅ Reduced CSS duplication

---

## 🚀 Getting Started

### 1. Install Dependencies

```bash
npm install
# or
yarn install
```

### 2. Run Development Server

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### 3. Start Building Components

- **Use the building blocks** from `/components/contentful/blocks`
- **Reference the types** from `/components/types/models.ts`
- **Apply styles** using tokens from `/components/contentful/styles/tokens.json`
- **Place new components** in `/components` or appropriate subdirectories

---

## 📐 Component Development Guidelines

### Do's ✅

- ✅ Use existing building blocks as foundations
- ✅ Apply type definitions from `models.ts`
- ✅ Use design tokens for styling (via `tokens.json`)
- ✅ Create reusable, single-responsibility components
- ✅ Document prop requirements in JSDoc comments
- ✅ Keep component sizes focused (break into smaller pieces if needed)

### Don'ts ❌

- ❌ Hardcode Tailwind classes; use tokens instead
- ❌ Skip TypeScript types
- ❌ Duplicate existing building block functionality
- ❌ Create overly complex components (break into smaller blocks)

### Component Template

```typescript
import { FC } from 'react';
import { GenericHeading, GenericCta } from '@/components/contentful/blocks';
import { ContentfulEntry } from '@/components/types/models';
import { getStyleClasses } from '@/components/contentful/styles/ConvertStyles';

/**
 * MyComponent - Brief description
 * @param {ContentfulEntry} heading - The heading content
 * @param {string} variant - Component variant (e.g., 'default', 'alt')
 */
interface MyComponentProps {
  heading: ContentfulEntry;
  variant?: 'default' | 'alt';
}

export const MyComponent: FC<MyComponentProps> = ({
  heading,
  variant = 'default'
}) => {
  return (
    <div className={getStyleClasses('layout', variant)}>
      <GenericHeading {...heading.fields} />
      {/* Use other building blocks here */}
    </div>
  );
};
```

---

## 📚 Useful Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Contentful Developer Guide](https://www.contentful.com/developers/docs/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

---

## 🔄 Workflow

1. **Design**: Plan your component structure using existing blocks
2. **Type**: Define props using `/components/types/models.ts`
3. **Build**: Compose components from building blocks
4. **Style**: Apply tokens from `tokens.json` via `ConvertStyles.ts`
5. **Test**: Verify in development server
6. **Document**: Add JSDoc comments and usage examples

---

## ✨ Key Features

| Feature                | Benefit                           |
| ---------------------- | --------------------------------- |
| **Pre-built Blocks**   | Speed up development              |
| **Full TypeScript**    | Type safety & IDE support         |
| **Centralized Tokens** | Consistent styling & easy updates |
| **Next.js**            | Performance & SSR capabilities    |
| **Contentful Ready**   | CMS integration built-in          |

---

## 📞 Questions?

Refer to the component files themselves—most include inline documentation and usage patterns for reference.
