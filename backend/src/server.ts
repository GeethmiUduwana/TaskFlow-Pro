import app from './app';
import { env } from './config/env';

const PORT = env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`=================================`);
  console.log(`🚀 TaskFlow Pro Backend Server`);
  console.log(`🌐 Environment: ${env.NODE_ENV}`);
  console.log(`📡 Server running on port: ${PORT}`);
  console.log(`=================================`);
});
