---
title: Transformando sua TV BOX parada em uma estação de jogos retrô
description: >-
  Tutorial completo passo a passo para transformar sua TV BOX parada em uma
  estação de jogos retrô
pubDate: 2026-12-15
updatedDate: 2026-12-15
tags:
  - tutorial
  - console-retrogaming
  - emuelec
  - tv-box
  - amlogic
  - retrogaming
draft: false
---
Instalar o **EmuELEC em uma TV Box ARM (processador Amlogic)** usando um cartão microSD ou pendrive é o método mais seguro para transformar o aparelho em um console retrô. Como o sistema roda externamente, o Android original na memória interna (eMMC) permanece intacto e livre de riscos de travamento permanente (*brick*).

> **Nota de compatibilidade:** O EmuELEC oficial funciona apenas em processadores **Amlogic** compatíveis (como S905, S905X, S905W, S905X2, S905X3, S905X4 e S922X). Aparelhos com chips Rockchip ou Allwinner não são suportados pelas versões oficiais.

---

## O que você vai precisar

* **Cartão microSD** (mínimo de 16 GB, Classe 10 recomendado) ou **pendrive USB**.
* **Computador** com leitor de cartão microSD ou com adaptador leitor de cartão microSD para USB.
* **Controle USB** (ou controle sem fio com adaptador USB 2.4 GHz) para a configuração inicial.
* **Clipe de papel** para acionar o botão de reset da TV Box.

---

## Passo 1: Identificar o hardware e baixar os arquivos

1. **Confirme o processador e a memória RAM:** Antes de baixar os arquivos, verifique o modelo exato do chip Amlogic e a quantidade de RAM da sua TV Box (você pode usar aplicativos como o **AIDA64** no Android para conferir).
2. **Baixe a imagem do EmuELEC:** Acesse a página oficial de releases do EmuELEC no GitHub (`github.com/EMUELEC/EmuELEC/releases`) e baixe o arquivo `.img.gz` adequado ao seu processador:
   * **Linha `Amlogic-ng` (versões 4.x):** Para chips mais recentes como **S905X2, S905X3, S905X4 e S922X** (ex.: `EmuELEC-Amlogic-ng.aarch64-4.8-Generic.img.gz`).
   * **Linha `Amlogic` (versão 3.9 ou builds da comunidade):** Para chips mais antigos como **S905X, S905W ou S912**.
3. **Baixe um gravador de imagem:** Instale o **Balena Etcher** ou o **Rufus** no seu computador.

---

## Passo 2: Gravar o sistema no cartão SD ou pendrive

1. Conecte o cartão microSD (ou pendrive) ao computador.
2. Abra o **Balena Etcher**, clique em **Flash from file** e selecione o arquivo `.img.gz` do EmuELEC (não é necessário descompactar).
3. Clique em **Select target** e escolha o cartão microSD ou pendrive correto.
4. Clique em **Flash!** e aguarde a conclusão da gravação e verificação.
5. **Aviso do Windows:** Ao finalizar, o Windows poderá exibir janelas pedindo para *"Formatar o disco"*. **Clique em Cancelar** em todas elas, pois o sistema não reconhece nativamente as partições Linux criadas.

---

## Passo 3: Configurar o arquivo DTB (Obrigatório)

O arquivo **DTB** (*Device Tree Blob*) informa ao kernel Linux como reconhecer a placa, o controle de memória, o Wi-Fi e a placa de rede da sua TV Box. Sem ele, o sistema não dará vídeo.

1. Abra o Explorador de Arquivos do computador e acesse a partição chamada **`EMUELEC`**.
2. Entre na pasta **`device_trees`**.
3. Localize o arquivo `.dtb` correspondente ao **processador**, **quantidade de RAM** e **velocidade da rede** (100M ou 1G) da sua TV Box:
   * *Exemplo (S905X4 com 2 GB de RAM):* `sc2_s905x4_2g.dtb` ou `sc2_s905x4_2g_1gbit.dtb`.
   * *Exemplo (S905X3 com 4 GB de RAM):* `sm1_s905x3_4g.dtb`.
4. **Copie** o arquivo escolhido e **cole na raiz** da partição `EMUELEC` (fora de qualquer pasta).
5. Caso já exista um arquivo `dtb.img` na raiz, apague-o.
6. **Renomeie** o arquivo `.dtb` colado na raiz para exatamente **`dtb.img`**.
7. Ejete o cartão microSD com segurança do computador.

---

## Passo 4: Primeiro boot na TV Box

Para que a TV Box ignore o sistema interno e inicie pelo cartão SD na primeira vez, siga o procedimento abaixo:

1. Desconecte o cabo de energia da TV Box.
2. Insira o cartão microSD na entrada lateral (ou o pendrive na porta USB) e conecte um controle USB.
3. Localize o **botão de reset** oculto. Na maioria das TV Boxes, ele fica **dentro do conector AV** (saída de áudio/vídeo P2) ou em um pequeno furo na parte inferior do aparelho, alguns aparelhos ainda podem ter um botão **update** na parte inferior.
4. Insira um palito de dente no furo e **pressione o botão** até sentir um clique leve.
5. **Mantendo o botão pressionado**, conecte o cabo de energia na TV Box.
6. Continue segurando até o logotipo do **EmuELEC** aparecer na tela; depois disso, pode soltar.

> **Alternativa sem botão de reset:** Inicie o Android normalmente com o cartão inserido, instale o app **Reboot to LibreELEC** (ou execute `reboot update` em um terminal Android) para reiniciar direto no EmuELEC.

---

## Passo 5: Configuração inicial e adição de jogos (ROMs)

1. **Redimensionamento automático:** No primeiro boot, o EmuELEC expandirá automaticamente a partição de armazenamento para ocupar todo o espaço livre do cartão e reiniciará sozinho em cerca de 2 minutos.
2. **Mapeamento do controle:** Quando a interface carregar, segure qualquer botão do controle e siga as instruções na tela para mapear os botões e definir a tecla **Hotkey** (normalmente o botão `Select`).
3. **Transferência de jogos (ROMs):**
   * **Via rede:** Recomendo a utilização do programa WinSCP para esse procedimento. 
   3.1. Pegue o IP: No EmuELEC (conectado à mesma rede do PC), aperte Start > Configurações de Rede e anote o Endereço IP.
   3.2. Conecte no WinSCP: Abra o programa no PC e preencha:
	   • Protocolo: SFTP (ou SCP)
	   • Host: IP da TV Box
	   • Porta: 22
	   • Usuário: root | Senha: emuelec
   3.3. Envie os jogos: No painel da direita (TV Box), abra /storage/roms/, entre na pasta do console desejado (ex.: snes, psx) e arraste os arquivos do seu PC para lá.
   3.4. Atualize o menu: Na TV Box, aperte Start > Configurações de Jogos > Atualizar Lista de Jogos.

   * **Direto no cartão SD:** Desligue o EmuELEC pelo menu (`Start > Sair > Desligar sistema`), insira o cartão no PC e copie os arquivos para as pastas dentro da partição **`EEROMS`**.

---

## Por que não instalar o EmuELEC direto na memória interna (eMMC) da TV BOX?

Diferente do Armbian (que possui o utilitário `armbian-install`), as versões atuais do EmuELEC (a partir da v4.4) **removeram oficialmente o script de instalação interna (`ceemmc`)**.

* **Risco de perda permanente (*hard brick*):** TV Boxes de marca ou modelos genéricos possuem layouts de partição e *bootloaders* variados. Tentar gravar o EmuELEC na eMMC pode corromper a tabela de partições e inutilizar o aparelho caso você não possua a ROM original para recuperação via cabo USB.
* **Desgaste e desempenho:** A memória interna de muitas TV Boxes desgasta rapidamente com gravações frequentes de *save states* e metadados. Rodar pelo cartão microSD Classe 10 ou pendrive USB 3.0 garante desempenho excelente e permite voltar ao Android original apenas removendo o cartão com o aparelho desligado.
