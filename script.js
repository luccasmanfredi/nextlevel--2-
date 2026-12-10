document.addEventListener('DOMContentLoaded', () => {
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('#main-nav');

  menuButton?.addEventListener('click', () => {
    const aberto = navigation?.classList.toggle('ativo');
    menuButton.setAttribute('aria-expanded', String(Boolean(aberto)));
  });

  navigation?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navigation.classList.remove('ativo');
      menuButton?.setAttribute('aria-expanded', 'false');
    });
  });

  const modal = document.querySelector('#login-modal');
  const loginForm = document.querySelector('#login-form');
  const loginFeedback = document.querySelector('#login-feedback');

  document.querySelectorAll('[data-open-login]').forEach((button) => {
    button.addEventListener('click', (event) => {
      event.preventDefault();
      modal?.showModal();
    });
  });

  document.querySelectorAll('[data-close-login]').forEach((button) => {
    button.addEventListener('click', () => modal?.close());
  });

  modal?.addEventListener('click', (event) => {
    if (event.target === modal) modal.close();
  });

  loginForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    if (loginFeedback) {
      loginFeedback.textContent = 'Envio de login demonstrativo recebido.';
      loginFeedback.classList.add('is-visible', 'ok');
    }
  });

  const courseCards = document.querySelectorAll('#course-grid article.cartao-curso');
  const filterTabs = document.querySelectorAll('nav.filters [data-filter]');
  const courseSearch = document.querySelector('#course-search');
  const emptyMessage = document.querySelector('#empty-msg');
  let categoriaSelecionada = 'todos';

  const filtrarCursos = () => {
    const busca = courseSearch?.value.trim().toLowerCase() || '';
    let cursosVisiveis = 0;

    courseCards.forEach((card) => {
      const categoriaCorresponde =
        categoriaSelecionada === 'todos' ||
        card.dataset.category === categoriaSelecionada;
      const textoCorresponde = card.textContent.toLowerCase().includes(busca);
      const mostrar = categoriaCorresponde && textoCorresponde;
      card.style.display = mostrar ? '' : 'none';
      if (mostrar) cursosVisiveis += 1;
    });

    if (emptyMessage) emptyMessage.hidden = cursosVisiveis > 0;
  };

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      categoriaSelecionada = tab.dataset.filter;
      filterTabs.forEach((item) => {
        item.setAttribute('aria-selected', String(item === tab));
      });
      filtrarCursos();
    });
  });

  courseSearch?.addEventListener('input', filtrarCursos);

  if (document.querySelector('table.tabela-turmas')) {
    document.querySelectorAll('[data-ver-turmas]').forEach((link) => {
      link.addEventListener('click', (event) => {
        event.preventDefault();
        document.querySelector('#turmas')?.scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  const contactForm = document.querySelector('#contact-form');
  const contactFeedback = document.querySelector('#form-success');

  contactForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    if (contactFeedback) {
      contactFeedback.classList.add('is-visible');
      contactFeedback.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      alert('Mensagem enviada com sucesso!');
    }
  });

});