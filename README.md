# Shift Hours (iPhone web app)

The phone companion of the Shift Hours Mac app. This repository holds only the page code: no data.
The data lives in a separate private repository, encrypted on the Mac (PBKDF2-SHA256 → AES-256-GCM);
the phone reads it with a read-only key and decrypts it with a passphrase, both entered once via a setup code.
