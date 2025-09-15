function maskId(id) {
  return id && id.length > 5 ? "x".repeat(5) + id.slice(5) : id;
}

module.exports = maskId;
