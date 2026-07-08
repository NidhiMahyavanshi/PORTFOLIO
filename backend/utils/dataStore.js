const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');

const dataDir = path.join(__dirname, '..', 'data');
const dataFile = path.join(dataDir, 'content.json');

const emptyStore = {
  about: null,
  contacts: [],
  experience: null,
  home: null,
  portfolio: null,
};

const isMongoConnected = () => mongoose.connection.readyState === 1;

const ensureStoreFile = () => {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  if (!fs.existsSync(dataFile)) {
    fs.writeFileSync(dataFile, JSON.stringify(emptyStore, null, 2));
  }
};

const readStore = () => {
  ensureStoreFile();

  try {
    return { ...emptyStore, ...JSON.parse(fs.readFileSync(dataFile, 'utf8')) };
  } catch {
    return { ...emptyStore };
  }
};

const writeStore = (store) => {
  ensureStoreFile();
  fs.writeFileSync(dataFile, JSON.stringify({ ...emptyStore, ...store }, null, 2));
};

const getData = (key, fallback) => {
  const store = readStore();

  if (store[key]) {
    return store[key];
  }

  setData(key, fallback);
  return fallback;
};

const setData = (key, value) => {
  const store = readStore();
  store[key] = value;
  writeStore(store);
  return value;
};

module.exports = {
  getData,
  isMongoConnected,
  setData,
};
