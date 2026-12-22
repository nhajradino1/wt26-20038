function forUWhile(kod) {
  const re = /^([ \t]*)for\s*\(\s*([^;]+?)\s*;\s*([^;]+?)\s*;\s*([^)]+?)\s*\)\s*\r?\n?\{([\s\S]*?)\n\1\}/gm;
  return kod.replace(re, (_, indent, init, cond, step, body) => {
    const cleanBody = body.replace(/^\n/, "");
    return `${indent}${init};\n${indent}while (${cond}) {\n${cleanBody}\n${indent}  ${step};\n${indent}}`;
  });
}

document.getElementById("btnKonvertuj").addEventListener("click", () => {
  document.getElementById("izlaz").textContent =
    forUWhile(document.getElementById("cKod").value);
});
