/**
 * DSAN · ARPE — Interatividade do Brandbook Web
 * - Alternância de fundos para validação P&B -> Cor -> Negativo dos logotipos
 * - Cópia rápida de tokens CSS e códigos HEX com anúncio ARIA
 * - Abas acessíveis (seleção por foco/clique + suporte a Ctrl+F via beforematch)
 * - Simulação interativa na prova real do InspeSAN
 */

document.addEventListener('DOMContentLoaded', () => {
  const toastEl = document.getElementById('copy-toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2400);
  }

  /* 1. Seletor de Superfície de Validação dos Logotipos (Branco / Slate / P&B / Marinho) */
  const logoShowcase = document.getElementById('logo-validation-area');
  const surfaceButtons = document.querySelectorAll('[data-set-logo-mode]');

  surfaceButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-set-logo-mode');
      if (logoShowcase) {
        logoShowcase.setAttribute('data-logo-mode', mode);
      }
      surfaceButtons.forEach((b) => {
        b.setAttribute('aria-pressed', String(b === btn));
      });
    });
  });

  /* 2. Cópia de Cores & Variáveis CSS com 1 clique */
  document.querySelectorAll('[data-copy-value]').forEach((el) => {
    el.addEventListener('click', async () => {
      const value = el.getAttribute('data-copy-value');
      const label = el.getAttribute('data-copy-label') || value;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copiado: ${label} (${value})`);
      } catch {
        showToast(`Token: ${value}`);
      }
    });
  });

  /* 3. Abas Acessíveis das Provas Reais (com suporte a teclado e Ctrl+F beforematch) */
  const tablists = document.querySelectorAll('[role="tablist"]');

  tablists.forEach((tablist) => {
    const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
    const panels = tabs
      .map((tab) => document.querySelector(`[role="tabpanel"][aria-labelledby="${tab.id}"]`))
      .filter(Boolean);

    function activateTab(nextTab, moveFocus = false) {
      tabs.forEach((tab, idx) => {
        const isSelected = tab === nextTab;
        tab.setAttribute('aria-selected', String(isSelected));
        tab.setAttribute('tabindex', isSelected ? '0' : '-1');
        const panel = panels[idx];
        if (panel) {
          if (isSelected) {
            panel.removeAttribute('hidden');
          } else {
            panel.setAttribute('hidden', 'until-found');
          }
        }
      });

      if (moveFocus) {
        nextTab.focus();
        nextTab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      }
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => activateTab(tab, false));

      tab.addEventListener('keydown', (e) => {
        let targetIdx = null;
        if (e.key === 'ArrowRight') targetIdx = (index + 1) % tabs.length;
        if (e.key === 'ArrowLeft') targetIdx = (index - 1 + tabs.length) % tabs.length;
        if (e.key === 'Home') targetIdx = 0;
        if (e.key === 'End') targetIdx = tabs.length - 1;

        if (targetIdx !== null) {
          e.preventDefault();
          activateTab(tabs[targetIdx], true);
        }
      });
    });

    panels.forEach((panel, idx) => {
      panel.addEventListener('beforematch', () => {
        activateTab(tabs[idx], false);
      });
    });
  });

  /* 4. Simulação interativa na Prova 1 (InspeSAN — Iniciar Vistoria) */
  const inspesanForm = document.getElementById('inspesan-demo-form');
  if (inspesanForm) {
    inspesanForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const citySelect = document.getElementById('demo-municipio');
      const checkedService = inspesanForm.querySelector('input[name="demo-servico"]:checked');
      const city = citySelect ? citySelect.value : 'Recife';
      const service = checkedService ? checkedService.value : 'SAA';
      showToast(`Sessão InspeSAN pronta: ${city} · Escopo ${service}`);
    });
  }

  /* 5. Botão de Impressão / Exportação PDF */
  document.querySelectorAll('[data-trigger-print]').forEach((btn) => {
    btn.addEventListener('click', () => window.print());
  });

  /* 6. Destaque ativo na barra secundária de navegação ao rolar */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.subnav-link');

  if ('IntersectionObserver' in window && sections.length && navLinks.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0 }
    );

    sections.forEach((sec) => io.observe(sec));
  }
});
