'use client';
import { useState } from 'react';
import { usePadaria } from '@/context/PadariaContext';
import { ListaFuncionarios } from '@/components/admin/lists/ListaFuncionarios';
import { CadastroFuncionario } from '@/components/admin/forms/CadastroFuncionario';
import { Modal } from '@/components/ui/Modal';

export default function FuncionariosPage() {
  const { funcionarios, salvarFunc, excluirFunc } = usePadaria();
  const [editando, setEditando] = useState(null);
  const [cadastrando, setCadastrando] = useState(false);
  const fechar = () => { setCadastrando(false); setEditando(null); };

  return (
    <>
      <ListaFuncionarios
        funcionarios={funcionarios}
        onNovo={() => { setEditando(null); setCadastrando(true); }}
        onEditar={(f) => { setEditando(f); setCadastrando(false); }}
        onExcluir={excluirFunc}
      />
      {(cadastrando || editando !== null) && (
        <Modal
          title={editando ? 'Editar Funcionário' : 'Cadastro de Funcionário'}
          subtitle={editando ? 'Atualize os dados do colaborador' : 'Registre um novo colaborador na equipe da padaria'}
          width={820}
          onClose={fechar}
        >
          <CadastroFuncionario
            editando={editando}
            onSalvar={(f) => { salvarFunc(f); fechar(); }}
            onCancelar={fechar}
          />
        </Modal>
      )}
    </>
  );
}
