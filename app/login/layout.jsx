// app/login/layout.jsx — the login page is a client component (it cannot export metadata), so its own canonical lives here.
// /login is listed in sitemap.xml; before v19.9 it inherited the HOME page's canonical, which contradicted the sitemap.
export const metadata = {
  title: 'लॉगिन | Login',
  alternates: { canonical: '/login' },
};

export default function LoginLayout({ children }) {
  return children;
}
