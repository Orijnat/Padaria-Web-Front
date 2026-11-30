'use client';
import { useState } from 'react';
import { usePadaria } from '@/context/PadariaContext';
import { ListaFabricacao } from '@/components/admin/lists/ListaFabricacao';
import { CadastroFabricacao } from '@/components/admin/forms/CadastroFabricacao';
import { Modal } from '@/components/ui/Modal';

export default function FabricacaoPage() {
  const { fabricacoes, produtos, funcionarios, salvarFab, excluirFab, mudarStatusFabricacao } = usePadaria();
  const [editando, setEditando] = useState(null);
  const [cadastrando, setCadastrando] = useState(false);
  const fechar = () => { setCadastrando(false); setEditando(null); };

  return (
    <>
      <ListaFabricacao
        fabricacoes={fabricacoes}
        produtos={produtos}
        funcionarios={funcionarios}
        onNova={() => { setEditando(null); setCadastrando(true); }}
        onEditar={(f) => { setEditando(f); setCadastrando(false); }}
        onExcluir={excluirFab}
        onMudarStatus={mudarStatusFabricacao}
      />
      {(cadastrando || editando !== null) && (
        <Modal
          title={editando ? 'Editar Ordem de Fabricação' : 'Nova Ordem de Fabricação'}
          subtitle={editando ? 'Atualize a ordem de produção' : 'Registre uma nova ordem de produção'}
          width={820}
          onClose={fechar}
        >
          <CadastroFabricacao
            editando={editando}
            produtos={produtos}
            funcionarios={funcionarios}
            onSalvar={(f) => { salvarFab(f); fechar(); }}
            onCancelar={fechar}
          />
        </Modal>
      )}
    </>
  );
}
