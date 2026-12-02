// vite.config.js
// Tells Vite's bundler (Rollup) that each of these HTML files is a page of its own.
import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        index: resolve(__dirname, "index.html"),
        login: resolve(__dirname, "login.html"),
        overview: resolve(__dirname, "overview.html"),
        finances: resolve(__dirname, "finances.html"),
        expenses: resolve(__dirname, "expenses.html"),
        addTransaction: resolve(__dirname, "addTransaction.html"),
        editIncome: resolve(__dirname, "editIncome.html"),
        editExpense: resolve(__dirname, "editExpense.html"),
      },
    },
  },
});
