# Além — viagens espaciais

Landing page demonstrativa em HTML, CSS e JavaScript. As viagens são fictícias; as imagens da galeria são reais e vêm da [Nebulum Mars Rovers API](https://rovers.nebulum.one/).

Abra `index.html` no navegador ou execute `python3 -m http.server 8000` nesta pasta e acesse `http://localhost:8000`. A galeria precisa de conexão com a internet; caso a API esteja indisponível, é possível tentar novamente.

As fotos do rover selecionado são consultadas automaticamente a cada 5 minutos enquanto a página está visível e ao retornar para ela. Use **Carregar mais fotos** para mostrar mais imagens da última resposta da API, três por vez. Se uma atualização falhar, as últimas fotos carregadas continuam visíveis. A API pode retornar as mesmas fotos até que novas imagens sejam disponibilizadas.

Os botões **A−** e **A+** ajustam o tamanho do texto entre 80% e 150%. A preferência é salva no navegador quando o armazenamento está disponível.

Os links do WhatsApp abrem uma mensagem preenchida para que o usuário escolha o destinatário. Para direcionar a um atendimento específico, substitua `https://wa.me/?text=` por `https://wa.me/NUMERO?text=` nos links do `index.html`, usando o número completo com código do país e DDD, somente com dígitos.
