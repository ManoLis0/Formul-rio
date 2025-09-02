document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('cadastro-form');

    form.addEventListener('submit', function(evento) {
        evento.preventDefault();

        const dadosForm = new FormData(form);
        const dados = {};

        dadosForm.forEach((valor, chave) => {
            if (chave === 'idiomas' && dados[chave]) {
                if (Array.isArray(dados[chave])) {
                    dados[chave].push(valor);
                } else {
                    dados[chave] = [dados[chave], valor];
                }
            } else {
                dados[chave] = valor;
            }
        });

        const senha = dados.senha;
        const senhaConfirmada = dados['confirmar-senha'];
        const senhaInput = document.getElementById('senha-usuario');
        const confirmarSenhaInput = document.getElementById('confirmar-senha-usuario');

        senhaInput.classList.remove('erro-borda');
        confirmarSenhaInput.classList.remove('erro-borda');

        if (!senha || !senhaConfirmada) {
            alert('Por favor, preencha todos os campos de senha.');
            senhaInput.classList.add('erro-borda');
            confirmarSenhaInput.classList.add('erro-borda');
        } else if (senha !== senhaConfirmada) {
            alert('As senhas não coincidem!');
            senhaInput.classList.add('erro-borda');
            confirmarSenhaInput.classList.add('erro-borda');
        } else {
            alert('Senhas conferem. Formulário enviado com sucesso!');
            console.log(dados);
        }
    });
});























//6-7