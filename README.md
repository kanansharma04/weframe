# Weframe Dashboard

A modern, responsive dashboard built with Next.js, Tailwind CSS, and shadcn/ui. This project features a sidebar, dashboard cards, and a vibrant uploads section, all designed for seamless use across devices.

## Features

- **Responsive Layout**: Adapts to all screen sizes (mobile, tablet, desktop)
- **Sidebar Navigation**: Full-height sidebar with navigation links
- **Dashboard Cards**: Colorful, informative cards for franchisees, account progress, insights, and leads
- **My Uploads Section**: Uploads table with file icons, toggles, and filters
- **Vibrant UI**: Uses shadcn/ui and Lucide icons for a lively, modern look
- **TypeScript**: Fully typed for safety and maintainability

## Tech Stack

- [Next.js](https://nextjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/)
- [Lucide Icons](https://lucide.dev/)
- TypeScript

## Getting Started

1. **Install dependencies**
   ```sh
   npm install
   ```
2. **Run the development server**
   ```sh
   npm run dev
   ```
3. **Open in browser**
   Visit [http://localhost:3000](http://localhost:3000)

## Project Structure

```
weframe-dashboard/
├── app/
│   ├── page.tsx
│   ├── layout.tsx
├── components/
│   ├── sidebar.tsx
│   ├── appbar.tsx
│   ├── dashboard/
│   │   ├── accountprogress.tsx
│   │   ├── franchiseoverview.tsx
│   │   ├── insights.tsx
│   │   ├── leads.tsx
│   │   ├── Dashboardmain.tsx
│   ├── my-uploads/
│   │   ├── MyUploads.tsx
│   │   ├── UploadRow.tsx
│   │   ├── uploadData.ts
│   │   ├── types.ts
│   ├── ui/
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   ├── button.tsx
│   │   ├── select.tsx
│   │   ├── switch.tsx
├── public/
│   ├── *.svg
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── README.md
```

## Customization

- **Colors & Styles**: Easily change colors in Tailwind classes for your brand.
- **Add More Cards**: Extend dashboard by adding new card components in `components/dashboard/`.
- **File Types**: Add new icons and file types in `uploadData.ts` and `UploadRow.tsx`.

## Contributing

Pull requests are welcome! For major changes, please open an issue first to discuss what you would like to change.

## License

MIT
