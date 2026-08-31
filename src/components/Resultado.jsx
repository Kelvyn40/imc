

// TABELA IMC COM OS DADOS
const TABELA_IMC =[
    {id:"abaixo",limite:18.5,classificacao:"Abaixo do Peso",faixa:"abaixo de 18,5" },
    {id:"normal",limite:25,classificacao:"Peso Normal",faixa:"18,5 - 24,9" },
    {id:"sobrepeso",limite:30,classificacao:"Sobrepeso",faixa:"25 - 29,9" },
    {id:"grau1",limite:35,classificacao:"Obesidade Grau-I",faixa:"30 - 34,9" },
    {id:"grau2",limite:40,classificacao:"Obesidade Grau-II",faixa:"35 - 39,9" },
    {id:"grau3",limite:Infinity,classificacao:"Obesidade Grau-III",faixa:"Maior ou Igual a 40" },
];

// Arrow function com desestruturação
const Resultado = ({resultado}) => {
    //Função parseFloat , pega a variavel resultado e converte para numero decimal (ponto flutuante)
    const valor = parseFloat(resultado);

  return (
    <section className="w-full max-w-xl mx-auto my-6 px-4">
          <div className="overflow-hidden rouded-xl shadow-xl border bg-blue-300">
        <table className="w-full text-left text-sm text-gray-600">
            <thead className="bg-purple-400 text-white uppercase text-xs font-semibold">
                <tr>
                    <th className="py-3 px-6">Classificação</th>
                    <th className="py-3 px-6">IMC</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-white">
                {TABELA_IMC.map((item,index)=>{
                    const limiteAnterior = index >0 ? TABELA_IMC[index -1].limite :0;
                    const isAtivo = !isNaN(valor) && valor >=limiteAnterior && valor < item.limite;

                    return(
                               <tr key={item.id} 
                                  className={`transition-colors duration-200 
                                  ${isAtivo 
                                  ? "bg-blue-500 font-bold text-white border-blue-300" 
                                  : "hover-bg-gray-200 text-gray-700"}` }>
                                  <td className="py-3 px-6">{item.classificacao}</td>
                                  <td className="py-3 px-6">{item.faixa}</td>
                              </tr>
                          )
                      })}
                  </tbody>

              </table>

        </div>
     
    </section>
  )
}

export default Resultado
