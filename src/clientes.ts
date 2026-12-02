import type { Cliente, ResultadoOperacao } from "./types";

const clientes: Cliente[] = [];

function cadastrarCliente(novoCliente: Cliente): ResultadoOperacao<Cliente> {
  const idLimpo = novoCliente.id.trim();
  const nomeLimpo = novoCliente.nome.trim();
  const emailLimpo = novoCliente.email.trim().toLowerCase();

  if (!idLimpo) {
    return {
      sucesso: false,
      mensagem: "O identificador do cliente é obrigatório.",
    };
  }

  if (!nomeLimpo) {
    return {
      sucesso: false,
      mensagem: "O nome do cliente não pode estar vazio.",
    };
  }

  if (!emailLimpo || !emailLimpo.includes("@")) {
    return {
      sucesso: false,
      mensagem: "Informe um e-mail válido para o cliente.",
    };
  }

  const idJaExiste = clientes.some((c) => c.id === idLimpo);
  if (idJaExiste) {
    return {
      sucesso: false,
      mensagem: `Já existe um cliente cadastrado com o identificador '${idLimpo}'.`,
    };
  }

  const emailJaExiste = clientes.some((c) => c.email === emailLimpo);
  if (emailJaExiste) {
    return {
      sucesso: false,
      mensagem: `Já existe um cliente cadastrado com o e-mail '${emailLimpo}'.`,
    };
  }

  const clienteFormatado: Cliente = {
    id: idLimpo,
    nome: nomeLimpo,
    email: emailLimpo,
  };

  clientes.push(clienteFormatado);

  return {
    sucesso: true,
    mensagem: `Cliente '${clienteFormatado.nome}' cadastrado com sucesso.`,
    dados: clienteFormatado,
  };
}

function listarClientes(): Cliente[] {
  return [...clientes];
}

function buscarClientePorId(id: string): Cliente | undefined {
  return clientes.find((c) => c.id === id);
}

function buscarClientePorEmail(email: string): Cliente | undefined {
  const emailLimpo = email.trim().toLowerCase();
  return clientes.find((c) => c.email === emailLimpo);
}

interface DadosAtualizacaoCliente {
  nome?: string;
  email?: string;
}

function atualizarCliente(
  id: string,
  dados: DadosAtualizacaoCliente
): ResultadoOperacao<Cliente> {
  const cliente = clientes.find((c) => c.id === id);
  if (!cliente) {
    return {
      sucesso: false,
      mensagem: `Cliente com identificador '${id}' não encontrado.`,
    };
  }

  if (dados.nome !== undefined) {
    const nomeLimpo = dados.nome.trim();
    if (!nomeLimpo) {
      return {
        sucesso: false,
        mensagem: "O nome do cliente não pode estar vazio.",
      };
    }
    cliente.nome = nomeLimpo;
  }

  if (dados.email !== undefined) {
    const emailLimpo = dados.email.trim().toLowerCase();
    if (!emailLimpo || !emailLimpo.includes("@")) {
      return {
        sucesso: false,
        mensagem: "Informe um e-mail válido.",
      };
    }

    const emailEmUso = clientes.some(
      (c) => c.email === emailLimpo && c.id !== id
    );
    if (emailEmUso) {
      return {
        sucesso: false,
        mensagem: `O e-mail '${emailLimpo}' já está em uso por outro cliente.`,
      };
    }

    cliente.email = emailLimpo;
  }

  return {
    sucesso: true,
    mensagem: `Cliente '${cliente.nome}' atualizado com sucesso.`,
    dados: cliente,
  };
}

function removerCliente(id: string): ResultadoOperacao<Cliente> {
  const indice = clientes.findIndex((c) => c.id === id);
  if (indice === -1) {
    return {
      sucesso: false,
      mensagem: `Cliente com identificador '${id}' não encontrado para remoção.`,
    };
  }

  const clienteRemovido = clientes[indice]!;
  clientes.splice(indice, 1);

  return {
    sucesso: true,
    mensagem: `Cliente '${clienteRemovido.nome}' removido com sucesso.`,
    dados: clienteRemovido,
  };
}

export type { DadosAtualizacaoCliente };
export {
  cadastrarCliente,
  listarClientes,
  buscarClientePorId,
  buscarClientePorEmail,
  atualizarCliente,
  removerCliente,
};