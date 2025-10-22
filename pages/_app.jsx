import "bootstrap/dist/css/bootstrap.min.css";
import { wrapper } from "/redux/store";
import Layout from "/components/layouts/Layout";
import "../styles/style.scss";

function MyApp({ Component, pageProps }) {
  return (
    <Layout {...pageProps}>
      <Component {...pageProps} />
    </Layout>
  );
}

export default wrapper.withRedux(MyApp);
