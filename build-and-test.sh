
#!/bin/bash

echo "Starting Node.js CI Pipeline"

cd app || exit 1

echo "Installing dependencies"
npm ci || exit 1

echo "Checking JavaScript syntax"
node --check server.js || exit 1

echo "Running application tests"
node --test server.test.js || exit 1

echo "CI Pipeline Completed Successfully"

