---
title: "Instalando Armbian em uma TV Box"
description: "Tutorial prático para instalar Armbian em TV Boxes Amlogic, configurar o DTB e validar o hardware."
pubDate: 2026-12-14
tags: ['tvbox', 'linux', 'armbian', 'amlogic']
---

# 🐧 Instalando Armbian em uma TV Box

![Capa — Armbian em TV Box](imagens/capa-armbian.svg)

Um guia rápido para iniciar o **Armbian em uma TV Box Amlogic**, testar o hardware e, somente depois, avaliar a instalação na memória interna.

> ⚠️ **Atenção:** TV Boxes aparentemente iguais podem ter placas, memórias e componentes diferentes. A imagem do sistema e o arquivo DTB precisam ser compatíveis com o hardware exato.

## 🧰 1. O que você vai precisar

- 📺 TV Box com SoC Amlogic.
- 💾 Cartão microSD de 8 GB ou mais (16 GB recomendado).
- 💻 Computador com Windows ou Linux.
- 🔌 Leitor de cartões microSD.
- 🌐 Conexão Ethernet ou Wi-Fi.

## 📥 2. Baixar uma imagem compatível

1. Identifique o modelo do processador e, se possível, da placa da TV Box.
2. Consulte as imagens e instruções da comunidade para esse hardware.
3. Prefira uma imagem **Minimal**, sem interface gráfica, para economizar memória e armazenamento.

**Referências oficiais/comunitárias:**

- [Site do Armbian](https://www.armbian.com/)
- [Armbian Community Builds](https://github.com/armbian/community)
- [Projeto comunitário para Amlogic S9xxx](https://github.com/ophub/amlogic-s9xxx-armbian)

> 💡 Não escolha a imagem apenas pelo nome comercial da TV Box. Confirme o SoC, a placa e os relatos de compatibilidade.

## 🖥️ 3. Gravar a imagem no microSD

1. Baixe e instale o [balenaEtcher](https://etcher.balena.io/).
2. Insira o cartão microSD no computador.
3. Abra o Etcher e selecione o arquivo de imagem Armbian.
4. Selecione cuidadosamente o cartão microSD como destino.
5. Clique em **Flash** e aguarde a verificação terminar.

⚠️ **A gravação apaga os dados do cartão selecionado.** Confira duas vezes a unidade de destino.

## 🧩 4. Conferir o DTB (Device Tree)

O DTB descreve o hardware da placa para o Linux: processador, memória, Ethernet, Wi-Fi, USB e outros componentes.

Em algumas imagens Amlogic, os DTBs ficam em uma pasta semelhante a:

```text
/dtb/amlogic/
```

Exemplos de nomes encontrados em placas da família S905X:

```text
meson-gxl-s905x-p212.dtb
meson-gxl-s905x-nexbox-a95x.dtb
```

O nome é apenas uma referência: **não significa que esses arquivos sejam adequados à sua TV Box**.

1. Consulte a documentação da imagem e a identificação da placa.
2. Escolha o DTB indicado para o hardware.
3. Confira o arquivo de configuração de boot usado pela imagem.
4. Se necessário, ajuste a referência ao DTB conforme a documentação.

Exemplo ilustrativo de uma linha de configuração:

```text
FDT /dtb/amlogic/meson-gxl-s905x-p212.dtb
```

> 🔎 O caminho e o formato da configuração variam entre imagens. Não crie ou altere arquivos de boot por tentativa e erro.

## 🚀 5. Inicializar pelo cartão

![Fluxo resumido](imagens/fluxo-instalacao.svg)

1. Desligue a TV Box e desconecte a alimentação.
2. Insira o microSD preparado.
3. Localize o botão de recuperação (em alguns modelos, fica dentro da entrada AV).
4. Siga o método de inicialização específico da placa: em muitos modelos, é preciso manter o botão pressionado enquanto conecta a alimentação.
5. Aguarde o boot e acompanhe a saída HDMI ou a conexão de rede.

⚠️ O método de recuperação não é universal. Consulte as instruções específicas do modelo; não force conectores nem use objetos metálicos.

## 🔐 6. Configuração inicial

No primeiro acesso:

1. Defina a senha de `root`, se solicitado.
2. Crie um usuário administrativo.
3. Configure idioma, região e fuso horário.
4. Configure a rede.

Atualize o sistema:

```bash
sudo apt update
sudo apt upgrade -y
sudo reboot
```

## 🧪 7. Verificar o hardware

Execute os comandos abaixo para conferir se o sistema reconheceu os componentes:

```bash
# Arquitetura e kernel
uname -a

# Processador
lscpu

# Memória
free -h

# Armazenamento
lsblk

# Temperaturas disponíveis
for f in /sys/class/thermal/thermal_zone*/temp; do
  [ -r "$f" ] && echo "$f: $(cat "$f")"
done

# Interfaces de rede
ip -brief addr

# Distribuição
cat /etc/os-release
```

Checklist de validação:

- [ ] 📺 Saída HDMI funcionando.
- [ ] 🌐 Ethernet ou Wi-Fi funcionando.
- [ ] 🔌 Portas USB reconhecidas.
- [ ] 💾 Memória e armazenamento identificados corretamente.
- [ ] 🌡️ Temperatura monitorável e sistema estável.
- [ ] 🔄 Reinicialização concluída sem erros.

## 💽 8. Instalação na eMMC — opcional

Depois de testar o sistema pelo microSD, pode ser possível instalá-lo na memória eMMC.

Antes de prosseguir:

- Faça backup dos dados e do Android original.
- Confirme que a imagem oferece suporte à instalação na eMMC.
- Verifique a compatibilidade do bootloader e do DTB.
- Leia as instruções específicas do projeto que forneceu a imagem.

Algumas distribuições oferecem ferramentas como `armbian-install`, mas a disponibilidade e o procedimento dependem da imagem.

> 🛑 **Não execute a instalação na eMMC sem confirmar a compatibilidade.** O procedimento pode apagar o Android e deixar a TV Box sem inicialização até que seja feita uma recuperação.

## ✅ 9. Recomendações finais

Para uma TV Box com poucos recursos, uma imagem Minimal costuma ser uma boa escolha para serviços leves de servidor.

**Ordem recomendada:** identificar o hardware → testar pelo microSD → validar rede, armazenamento e temperatura → fazer backup → avaliar a instalação na eMMC.

### 📚 Links úteis

- [Documentação do Armbian](https://docs.armbian.com/)
- [balenaEtcher](https://etcher.balena.io/)
- [Armbian para Amlogic S9xxx — projeto comunitário](https://github.com/ophub/amlogic-s9xxx-armbian)
