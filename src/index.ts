import "dotenv/config"
import { app } from "./app.js"
import { config } from "./config/index.js"
import { connectDatabase } from "./database/connection.js"

await connectDatabase()

app.listen(config.port, () => {
  console.log(`Server running on port ${config.port}`)
})
