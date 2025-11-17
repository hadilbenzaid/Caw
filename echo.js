function exf(s, n) {
  
  n = Number(n);
  if (!Number.isFinite(n) || n < 0) {
    console.error("Le deuxième argument doit être un entier >= 0");
    return;
  }
  
  for (let i = 0; i < n; i++) {
    console.log(s);
  }
}

// Only run if not being imported
if (require.main === module) {
  exf("echo", 5);
  exf("JS from server", 10);
}

// ADD THIS LINE:
module.exports = exf;