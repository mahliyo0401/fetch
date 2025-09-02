async function getComments() {
    let list = document.createElement('div');
    list.classList.add('list');

    let loadingText = document.createElement('h2');
    loadingText.innerHTML = 'Идет загрузка...';
    loadingText.classList.add('loading');
    document.body.append(loadingText);

    try {
      let res = await fetch('http://jsonplaceholder.typicode.com/comments');
      let data = await res.json();
      document.body.removeChild(loadingText);

      data.forEach((comment) => { 
        let { name, email, body } = comment;

        let title = document.createElement('h2');
        let mail = document.createElement('p');
        let text = document.createElement('p');
        let item = document.createElement('div');
        item.classList.add('item');

        title.innerHTML = `Имя: ${name}`;
        mail.innerHTML = `Email: ${email}`;
        text.innerHTML = `Комментарий: ${body}`;

        item.append(title, mail, text);
        list.append(item);
      });

      document.body.append(list);

    } catch (error) {
      console.log(error);
    }
  }
  getComments()