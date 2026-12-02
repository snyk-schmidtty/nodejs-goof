var cfenv = require("cfenv");

// ---- vulnerable ----

// ruleid: ouroborosast.sensitive-info-logged-to-console
console.log(JSON.stringify(cfenv.getAppEnv()));

var mongoCFUri = cfenv.getAppEnv().getServiceURL('goof-mongo');
var mongoUri = 'mongodb://localhost/express-todo';
if (mongoCFUri) {
  mongoUri = mongoCFUri;
} else if (process.env.MONGOLAB_URI) {
  mongoUri = process.env.MONGOLAB_URI;
}
// ruleid: ouroborosast.sensitive-info-logged-to-console
console.log("Using Mongo URI " + mongoUri);

// ruleid: ouroborosast.sensitive-info-logged-to-console
logger.info("db password is " + process.env.DB_PASSWORD);

// ruleid: ouroborosast.sensitive-info-logged-to-console
console.log(JSON.stringify(process.env));

// ---- safe ----

var appEnv = cfenv.getAppEnv();
// ok: ouroborosast.sensitive-info-logged-to-console
console.log("server starting on " + appEnv.url);

// ok: ouroborosast.sensitive-info-logged-to-console
console.log("port " + appEnv.port + " name " + appEnv.name);

// ok: ouroborosast.sensitive-info-logged-to-console
console.log("public url " + process.env.PUBLIC_URL + " ttl " + process.env.TOKEN_EXPIRY);

var safeUri = process.env.MONGODB_URI;
// ok: ouroborosast.sensitive-info-logged-to-console
console.log("Using Mongo host " + safeUri.replace(/\/\/[^@\/]*@/, "//"));

// ok: ouroborosast.sensitive-info-logged-to-console
console.log("Connecting to local mongo");
