import {
  cadastrarProduto,
  listarProdutos,
} from "./produtos";
import {
  cadastrarCliente,
  listarClientes,
} from "./clientes";
import {
  adicionarAoCarrinho,
  calcularTotalCarrinho,
  obterResumoCarrinho,
} from "./carrinho";
import {
  finalizarPedido,
  listarPedidos,
} from "./pedidos";

console.log("=== 1. CADASTRANDO PRODUTOS ===");
console.log(
  cadastrarProduto({
    id: "PROD-01",
    nome: "Fone Bluetooth",
    categoria: "Eletrônicos",
    preco: 149.9,
    estoque: 10,
  })
);
console.log(
  cadastrarProduto({
    id: "PROD-02",
    nome: "Mochila Executiva",
    categoria: "Acessórios",
    preco: 199.0,
    estoque: 5,
  })
);
console.log("Produtos cadastrados:", listarProdutos());

console.log("\n=== 2. CADASTRANDO CLIENTE ===");
console.log(
  cadastrarCliente({
    id: "CLI-01",
    nome: "Lismeia Sulzbach",
    email: "lismeia@exemplo.com",
  })
);
console.log("Clientes cadastrados:", listarClientes());

console.log("\n=== 3. MONTANDO CARRINHO ===");
console.log(adicionarAoCarrinho("PROD-01", 2));
console.log(adicionarAoCarrinho("PROD-02", 1));
console.log("Resumo do carrinho:", obterResumoCarrinho());
console.log("Total do carrinho: R$", calcularTotalCarrinho().toFixed(2));

console.log("\n=== 4. FINALIZANDO PEDIDO ===");
console.log(finalizarPedido("CLI-01"));
console.log("Pedidos realizados:", listarPedidos());
console.log("Estoque atualizado após compra:", listarProdutos());