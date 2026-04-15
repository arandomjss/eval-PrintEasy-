import '../styles/globals.css'
import { PrintProvider } from '../context/PrintProvider'

export default function App({ Component, pageProps }) {
  return (
    <PrintProvider>
      <Component {...pageProps} />
    </PrintProvider>
  )
}
