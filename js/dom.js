const $ = (id) => document.getElementById(id);

$("btnrepetir").addEventListener("click", () => {
    const word = $("palabra").value ?? "";
    const times = Number($("numero").value);

    if (!Number.isFinite(times) || times < 0) {
        $("repeticion").innerHTML = '<span class="err">Ingresa un número válido (>= 0).</span>';
        return;
    }


    const out = Array.from({ length: Math.floor(times) }, () => word).join(" ");
    $("repeticion").textContent = out;
});
$("btnaplicar").addEventListener("click", () => {
    const color = $("elegircolor").value;
    $("texto").style.backgroundColor = color;
});
$("btncalcular").addEventListener("click", () => {
    const a = Number($("n1").value);
    const b = Number($("n2").value);

    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        $("resultado").innerHTML = '<span class="err">Ingresa números válidos.</span>';
        return;
    }

    const suma = a + b;
    const resta = a - b;
    const multi = a * b;

    let div = null;
    if (b === 0) {
        div = "No se puede dividir por 0";
    } else {
        div = a / b;
    }

    const sumaResultados =
        (typeof div === "number")
            ? (suma + resta + multi + div)
            : (suma + resta + multi);
let txt = "";
  txt += `${a} + ${b} = ${suma}\n`;
  txt += `${a} - ${b} = ${resta}\n`;
  txt += `${a} * ${b} = ${multi}\n`;
  txt += `${a} / ${b} = ${div}\n`;
  txt += `La suma de los resultados es ${sumaResultados}`;


  $("resultado").textContent = txt;
});
$("btninvertir").addEventListener("click", () => {
      const s = $("textoingresado").value ?? "";
      const reversed = s.split("").reverse().join("");
      $("textoinvertido").textContent = reversed;
    });