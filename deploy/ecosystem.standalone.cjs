module.exports = {
  apps: [
    {
      name: "mamdouh-kemisha-site",
      script: "server.js",
      cwd: __dirname,
      env: {
        NODE_ENV: "production",
        PORT: 3000,
        HOSTNAME: "0.0.0.0"
      },
      instances: 1,
      exec_mode: "fork",
      autorestart: true,
      max_memory_restart: "350M"
    }
  ]
};
