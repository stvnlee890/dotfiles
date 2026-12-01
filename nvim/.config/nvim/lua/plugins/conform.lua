return {
  {
    "stevearc/conform.nvim",
    opts = {
      formatters_by_ft = {
        rust = { "rustfmt" },
      },
      async = true,
      format_on_save = true,
    },
    config = function(_, opts)
      require("conform").setup(opts)

      -- Optional: keymap to format manually
      vim.keymap.set("n", "<leader>f", function()
        require("conform").format({ lsp_fallback = true })
      end, { desc = "Format buffer" })
    end,
  },
}
