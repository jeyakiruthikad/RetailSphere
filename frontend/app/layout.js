import '@fontsource-variable/archivo';
import './globals.css';
import Nav from '@/components/Nav';
import Topbar from '@/components/Topbar';

// Runs before paint so the saved or system theme never flashes.
const theme = "var t;try{t=localStorage.getItem('theme')}catch(e){}document.documentElement.dataset.theme=t||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')";

export const metadata = { title: { default: 'RetailSphere | Retail intelligence', template: '%s | RetailSphere' }, applicationName: 'RetailSphere', description: 'RetailSphere: store, product and sales trends from Hadoop MapReduce results' };

export default function Layout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: theme }} /></head>
      <body>
        <Nav />
        <div className="content">
        <Topbar />
        <main>{children}</main>
        <footer>RetailSphere. Figures are a batch snapshot computed by Hadoop MapReduce code from a generated dataset. Hadoop does not run on this website.</footer>
        </div>
      </body>
    </html>
  );
}
