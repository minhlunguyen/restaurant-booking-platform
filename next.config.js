module.exports = {
  images: {
    loader: 'imgix',
    path: `${process.env.NEXT_PUBLIC_APP_URL}`,
  },
  trailingSlash: true,
  reactStrictMode: true,
};
