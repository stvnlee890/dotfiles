return {
  "mrcjkb/rustaceanvim",
  version = "^8",
  lazy = false,
  init = function()
    -- rustaceanvim reads vim.g.rustaceanvim during initialization.
    vim.g.rustaceanvim = function()
      local cfg = require("rustaceanvim.config")

      local adapter = false
      local ok_registry, mason_registry = pcall(require, "mason-registry")
      if ok_registry then
        local ok_pkg, codelldb = pcall(mason_registry.get_package, "codelldb")
        if ok_pkg and codelldb then
          local extension_path = codelldb:get_install_path() .. "/extension/"
          local codelldb_path = extension_path .. "adapter/codelldb"
          local liblldb_path = extension_path .. "lldb/lib/liblldb.dylib"
          adapter = cfg.get_codelldb_adapter(codelldb_path, liblldb_path)
        end
      end

      return {
        dap = {
          adapter = adapter,
        },
        server = {
          on_attach = function(client, _bufnr)
            client.server_capabilities.inlayHintProvider = false
          end,
          settings = {
            ["rust-analyzer"] = {
              inlayHints = {
                typeHints = { enable = false },
                chainingHints = { enable = false },
                parameterHints = { enable = false },
              },
            },
          },
        },
      }
    end
  end,
}
