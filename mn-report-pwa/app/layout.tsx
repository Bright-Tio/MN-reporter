
export const metadata = {
  title: 'MN Report Generator',
  description: 'Generate ministry reports safely',
};

export default function RootLayout({ children }) {
  return (
    <html>
      <body>{children}</body>
    </html>
  );
}
