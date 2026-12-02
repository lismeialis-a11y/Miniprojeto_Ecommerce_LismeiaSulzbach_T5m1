import type { ItemPedido, Pedido, ResultadoOperacao } from "./types";
import { buscarClientePorId } from "./clientes";
import { atualizarProduto, buscarProdutoPorId } from "./produtos";
import {
  limparCarrinho,
  listarCarrinho,
  obterResumoCarrinho,
} from "./carrinho";

const pedidos: Pedido[] = [];

function finalizarPedido(clienteId: string): ResultadoOperacao<Pedido> {
  const cliente = buscarClientePorId(clienteId);
  if (!cliente) {
    return {
      sucesso: false,
      mensagem: `Cliente com identificador '${clienteId}' não encontrado.`,
    };
  }

  const itensNoCarrinho = listarCarrinho();
  if (itensNoCarrinho.length === 0) {
    return {
      sucesso: false,
      mensagem: "Não é possível finalizar o pedido com o carrinho vazio.",
    };
  }

  // Valida se todos os produtos ainda têm estoque suficiente antes de fechar
  for (const item of itensNoCarrinho) {
    const produto = buscarProdutoPorId(item.produtoId);
    if (!produto) {
      return {
        sucesso: false,
        mensagem: `Produto '${item.produtoId}' não existe mais no catálogo.`,
      };
    }

    if (item.quantidade > produto.estoque) {
      return {
        sucesso: false,
        mensagem: `Estoque insuficiente para '${produto.nome}'. Disponível: ${produto.estoque}.`,
      };
    }
  }

  const resumo = obterResumoCarrinho();

  const itensPedido: ItemPedido[] = resumo.itens.map((item) => ({
    produtoId: item.produtoId,
    nomeProduto: item.nomeProduto,
    precoUnitario: item.precoUnitario,
    quantidade: item.quantidade,
    subtotal: item.subtotal,
  }));

  // Dá baixa no estoque de cada produto comprado
  for (const item of itensPedido) {
    const produto = buscarProdutoPorId(item.produtoId);
    if (produto) {
      atualizarProduto(produto.id, {
        estoque: produto.estoque - item.quantidade,
      });
    }
  }

  const novoPedido: Pedido = {
    id: `PED-${String(pedidos.length + 1).padStart(3, "0")}`,
    clienteId: cliente.id,
    itens: itensPedido,
    total: resumo.total,
    data: new Date().toLocaleString("pt-BR"),
  };

  pedidos.push(novoPedido);
  limparCarrinho();

  return {
    sucesso: true,
    mensagem: `Pedido '${novoPedido.id}' finalizado com sucesso para ${cliente.nome}!`,
    dados: novoPedido,
  };
}

function listarPedidos(): Pedido[] {
  return [...pedidos];
}

function buscarPedidoPorId(id: string): Pedido | undefined {
  return pedidos.find((p) => p.id === id);
}

function listarPedidosPorCliente(clienteId: string): Pedido[] {
  return pedidos.filter((p) => p.clienteId === clienteId);
}

export {
  finalizarPedido,
  listarPedidos,
  buscarPedidoPorId,
  listarPedidosPorCliente,
};