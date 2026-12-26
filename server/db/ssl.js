// Hosted databases need SSL. A local PostgreSQL usually has it turned off.
function sslFor(connectionString = '') {
  const isLocal = /@(localhost|127\.0\.0\.1)[:/]/.test(connectionString);
  return isLocal ? false : { rejectUnauthorized: true };
}

module.exports = sslFor;
