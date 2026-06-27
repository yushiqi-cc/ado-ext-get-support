const path = require("path");

module.exports = (env, argv) => {
  const isProduction = (argv.mode || "production") === "production";

  return {
    mode: isProduction ? "production" : "development",
    entry: {
      supportView: "./src/views/supportView.tsx",
      supportAdmin: "./src/views/supportAdmin.tsx",
    },
    output: {
      path: path.resolve(__dirname, "dist"),
      filename: "[name].js",
    },
    resolve: {
      extensions: [".ts", ".tsx", ".js", ".json"],
    },
    module: {
      rules: [
        {
          test: /\.tsx?$/,
          use: "ts-loader",
          exclude: /node_modules/,
        },
        {
          test: /\.css$/,
          use: ["style-loader", "css-loader"],
        },
        {
          test: /\.scss$/,
          use: [
            "style-loader",
            "css-loader",
            {
              loader: "sass-loader",
              options: {
                api: "modern",
                sassOptions: {
                  loadPaths: [path.resolve(__dirname, "node_modules")],
                },
              },
            },
          ],
        },
      ],
    },
    devtool: false,
    performance: false,
  };
};