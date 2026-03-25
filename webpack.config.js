const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");

const isDev = process.env.NODE_ENV !== "production";

/** @type {import('webpack').Configuration} */
module.exports = {
  entry: "./src/index.tsx",

  output: {
    path: path.resolve(__dirname, "dist"),
    filename: isDev ? "[name].js" : "[name].[contenthash:8].js",
    chunkFilename: isDev ? "[name].chunk.js" : "[name].[contenthash:8].chunk.js",
    clean: true,
    publicPath: "/",
  },

  resolve: {
    extensions: [".tsx", ".ts", ".js", ".jsx"],
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },

  module: {
    rules: [
      {
        test: /\.(ts|tsx|js|jsx)$/,
        exclude: /node_modules/,
        use: {
          loader: "swc-loader",
          options: {
            jsc: {
              parser: { syntax: "typescript", tsx: true, dynamicImport: true },
              transform: {
                react: { runtime: "automatic", development: isDev },
              },
              target: "es2020",
              externalHelpers: true,
            },
            module: { type: "es6" },
            sourceMaps: isDev,
          },
        },
      },
      {
        test: /\.css$/,
        use: [
          isDev ? "style-loader" : MiniCssExtractPlugin.loader,
          { loader: "css-loader", options: { modules: false } },
        ],
      },
      {
        test: /\.(png|jpg|jpeg|gif|svg|ico|woff2?|eot|ttf|otf)$/,
        type: "asset/resource",
      },
    ],
  },

  plugins: [
    new HtmlWebpackPlugin({
      template: "./public/index.html",
      inject: "body",
      minify: !isDev,
    }),
    ...(!isDev
      ? [new MiniCssExtractPlugin({ filename: "styles/[name].[contenthash:8].css" })]
      : []),
  ],

  optimization: {
    splitChunks: {
      chunks: "all",
      cacheGroups: {
        react: {
          test: /[\\/]node_modules[\\/](react|react-dom|react-router|react-router-dom)[\\/]/,
          name: "react-vendor",
          priority: 20,
          reuseExistingChunk: true,
        },
        vendor: {
          test: /[\\/]node_modules[\\/]/,
          name: "vendor",
          priority: 10,
          reuseExistingChunk: true,
        },
      },
    },
    runtimeChunk: "single",
  },

  devServer: {
    port: 3000,
    hot: false,
    liveReload: true,
    historyApiFallback: true,
    open: false,
    compress: true,
    client: { overlay: { errors: true, warnings: false } },
  },

  devtool: isDev ? "eval-source-map" : "source-map",
  stats: { assets: true, modules: false, children: false },
};
