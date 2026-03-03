const path = require("path");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
// const CopyPlugin = require("copy-webpack-plugin");
const ImageMinimizerPlugin = require("image-minimizer-webpack-plugin");
const HtmlWebpackPlugin = require("html-webpack-plugin");

module.exports = {
  entry: "./src/javascripts/index.js",
  devtool: "source-map",
  output: {
    filename: "main.js",
    path: path.resolve(__dirname, "dist"),
  },
    mode: "development",
    devServer: {
    static: {
      // ファイルをおいてある場所によって変更してください。
      // distフォルダの中にindex.htmlがある場合には(__dirname, "dist")になります。
      directory: path.join(__dirname, "dist"),
    },
    watchFiles: ["src/**/*"],
    port: 8080,
     open: true,
    hot: true,
  },
  module: {
    rules: [
      {
        test: /\.(scss|sass|css)$/i,
        use: [MiniCssExtractPlugin.loader, "css-loader", "sass-loader"],
      },
      {
        test: /\.(png|jpe?g|gif|svg)$/i,
        type: "asset/resource",
        generator: {
          filename: "images/[name][ext]", 
        },
      },
    ],
  },
  plugins: [
    new MiniCssExtractPlugin({
      filename: "css/style.css",
    }),
      //  new CopyPlugin({
      // patterns: [
      //   { from: "src/images", to: "images" }
      // ],
      //  }),
       new HtmlWebpackPlugin({
  template: "src/index.html",
}),
  ],
  optimization: {
  minimize: true,
  minimizer: [
    new ImageMinimizerPlugin({
      minimizer: {
        implementation: ImageMinimizerPlugin.imageminMinify,
        options: {
          plugins: [
            ["imagemin-mozjpeg", { quality: 75 }],
            ["imagemin-pngquant", { quality: [0.6, 0.8] }],
          ],
        },
      },
      generator: [
        {
          implementation: ImageMinimizerPlugin.imageminGenerate,
          options: {
            plugins: [
              ["imagemin-webp", { quality: 75 }],
            ],
          }
        }
      ],
    }),
  ],
},
};