function tagSimples(textos, valor1, valor2) {
    console.log(textos);
    console.log(valor1);
    console.log(valor2);

    return `${textos[0]} ${valor1} ${textos[1]} ${valor2}`;
}

function taggedComponentLiteral() {
    const nome = "Joao";
    const idade = 25;

    //const resultado = tagSimples(('olá', 'oi'), 12, 33);
    const resultado = tagSimples`Meu nome é ${nome} e eu tenho ${idade}`;
    
  return(
    <>
        <div>
            <h1>Tagged Template Function no React</h1>
            <p>{resultado}</p>
        </div>
    </>
  );
}

export default taggedComponentLiteral;