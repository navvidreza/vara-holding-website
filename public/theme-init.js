// Set theme before first paint (default: light) to avoid a flash
      (function () {
        try {
          var t = localStorage.getItem('vara-theme-v3');
          if (t !== 'dark' && t !== 'light') t = 'light';
          document.documentElement.setAttribute('data-theme', t);
          document.documentElement.style.colorScheme = t;
          var m = document.querySelector('meta[name="theme-color"]');
          if (m) m.setAttribute('content', t === 'dark' ? '#131922' : '#F1F5F9');
        } catch (e) {
          document.documentElement.setAttribute('data-theme', 'light');
        }
      })();
