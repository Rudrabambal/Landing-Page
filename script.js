document.addEventListener('DOMContentLoaded', () => {
  
  // 1. Header Scroll Effect
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // 2. Mobile Nav Toggle
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');

  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
  });

  // Close mobile nav when clicking a link
  const navLinksItems = document.querySelectorAll('.nav-links a');
  navLinksItems.forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('active');
      navLinks.classList.remove('active');
    });
  });

  // 3. Pricing Toggle Logic
  const billingSwitch = document.getElementById('billing-switch');
  const monthlyLabel = document.getElementById('monthly-label');
  const yearlyLabel = document.getElementById('yearly-label');
  
  const pricePro = document.getElementById('price-pro');
  
  let isYearly = false;

  const updatePricing = (yearly) => {
    isYearly = yearly;
    if (isYearly) {
      billingSwitch.classList.add('toggled');
      monthlyLabel.classList.remove('active');
      yearlyLabel.classList.add('active');
      // Update values (20% off from $29 is $23)
      animateValue(pricePro, 29, 23, 300, '/mo');
    } else {
      billingSwitch.classList.remove('toggled');
      monthlyLabel.classList.add('active');
      yearlyLabel.classList.remove('active');
      animateValue(pricePro, 23, 29, 300, '/mo');
    }
  };

  billingSwitch.addEventListener('click', () => updatePricing(!isYearly));
  monthlyLabel.addEventListener('click', () => updatePricing(false));
  yearlyLabel.addEventListener('click', () => updatePricing(true));

  // Simple number transition animation
  function animateValue(obj, start, end, duration, suffix = '') {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const val = Math.floor(progress * (end - start) + start);
      obj.innerHTML = `$${val}<span>${suffix}</span>`;
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }

  // 4. FAQ Accordion Toggle
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Close all open items
      faqItems.forEach(i => i.classList.remove('active'));
      
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });

  // 5. Interactive Sandbox Terminal
  const sandboxInput = document.getElementById('sandbox-input');
  const sandboxBtn = document.getElementById('sandbox-btn');
  const terminalLogs = document.getElementById('terminal-logs');
  const cursorEntry = document.getElementById('cursor-entry');
  const presetBtns = document.querySelectorAll('.preset-btn');

  const simulations = {
    "Configure automated deployment pipeline": [
      { text: "Resolving GitHub webhook to trigger deployments...", delay: 400 },
      { text: "Cloning branch 'main' into ephemeral Docker container...", delay: 800 },
      { text: "Successfully packaged app: build size 14.8MB.", delay: 1200 },
      { text: "Creating Kubernetes Pod in regional cluster (us-central1)...", delay: 1600 },
      { text: "Configuring SSL certificate & mapping ingress routes...", delay: 2000 },
      { 
        text: "Deployment completed successfully! \n🚀 Live Link: <a href='#' class='text-gradient-cyan' style='text-decoration: underline;'>staging-ae-app.dev/preview</a>", 
        delay: 2400,
        isUI: true
      }
    ],
    "Analyze sales forecast & render chart": [
      { text: "Querying historical dataset from Google BigQuery database...", delay: 400 },
      { text: "Running linear regression projection for Q3 and Q4...", delay: 900 },
      { text: "Formatting dataset: confidence margin of error = ±2.3%...", delay: 1400 },
      {
        text: "Sales Forecast Data Visualized Below:",
        delay: 1800
      },
      {
        isChart: true,
        delay: 2200
      }
    ],
    "Deploy modern staging environment to GCP": [
      { text: "Authenticating Application Default Credentials (ADC) on GCP...", delay: 400 },
      { text: "Provisioning Cloud Run instance (aetheris-staging)...", delay: 900 },
      { text: "Applying VPC serverless connector & IAM access roles...", delay: 1400 },
      { 
        text: "Deployment active! \n🔗 URL: <a href='#' class='text-gradient' style='text-decoration: underline;'>aetheris-run-staging.gcp.dev</a>", 
        delay: 1900,
        isUI: true
      }
    ],
    "Scan codebase for security vulnerabilities": [
      { text: "Indexing 184 files across project root...", delay: 300 },
      { text: "Checking packages against NPM Advisory database...", delay: 700 },
      { text: "Analyzing code patterns for XSS & SQL Injection vectors...", delay: 1200 },
      { 
        text: "🟢 Scan complete: 0 vulnerabilities found! All libraries are up to date.", 
        delay: 1600,
        isUI: true
      }
    ]
  };

  let isRunningSim = false;

  const runSimulation = (cmd) => {
    if (isRunningSim) return;
    isRunningSim = true;
    sandboxBtn.disabled = true;
    
    // Clear terminal log list (except cursor entry)
    const logs = Array.from(terminalLogs.children);
    logs.forEach(log => {
      if (log !== cursorEntry) {
        log.remove();
      }
    });

    // Add command input line
    const cmdLog = document.createElement('div');
    cmdLog.className = 'log-entry';
    cmdLog.innerHTML = `<span class="log-prompt">aetheris &gt;</span><span>${cmd}</span>`;
    terminalLogs.insertBefore(cmdLog, cursorEntry);

    // Get simulation steps or default simulation
    const steps = simulations[cmd] || [
      { text: `Executing custom query: "${cmd}"...`, delay: 500 },
      { text: "Resolving components and processing request...", delay: 1200 },
      { text: "🟢 Operation completed. Ready for next command.", delay: 1800, isUI: true }
    ];

    steps.forEach((step, index) => {
      setTimeout(() => {
        const logEntry = document.createElement('div');
        logEntry.className = 'log-entry';
        
        if (step.isUI) {
          logEntry.innerHTML = `
            <span class="log-prompt">aetheris &gt;</span>
            <div class="log-response active-ui">
              ${step.text.replace(/\n/g, '<br>')}
            </div>
          `;
        } else if (step.isChart) {
          logEntry.innerHTML = `
            <span class="log-prompt">aetheris &gt;</span>
            <div class="log-response active-ui" style="display: flex; gap: 8px; align-items: flex-end; height: 100px; padding: 1.5rem 1rem 0.5rem; width: 100%; max-width: 250px;">
              <div style="width: 20%; background: var(--primary); border-radius: 2px; height: 40%;"></div>
              <div style="width: 20%; background: var(--primary); border-radius: 2px; height: 60%;"></div>
              <div style="width: 20%; background: var(--accent); border-radius: 2px; height: 80%;"></div>
              <div style="width: 20%; background: var(--secondary); border-radius: 2px; height: 95%;"></div>
            </div>
          `;
        } else {
          logEntry.innerHTML = `
            <span class="log-prompt">aetheris &gt;</span>
            <span class="log-response">${step.text}</span>
          `;
        }

        terminalLogs.insertBefore(logEntry, cursorEntry);
        terminalLogs.scrollTop = terminalLogs.scrollHeight;

        // Finish state
        if (index === steps.length - 1) {
          isRunningSim = false;
          sandboxBtn.disabled = false;
        }
      }, step.delay);
    });
  };

  // Run initial simulation
  runSimulation(sandboxInput.value);

  sandboxBtn.addEventListener('click', () => {
    const cmd = sandboxInput.value.trim();
    if (cmd) {
      runSimulation(cmd);
    }
  });

  sandboxInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      const cmd = sandboxInput.value.trim();
      if (cmd) {
        runSimulation(cmd);
      }
    }
  });

  presetBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const cmd = btn.getAttribute('data-cmd');
      sandboxInput.value = cmd;
      runSimulation(cmd);
    });
  });

  // 6. Toast Notifications (Newsletter Submission)
  const newsletterForm = document.getElementById('newsletter-form');
  const newsletterEmail = document.getElementById('newsletter-email');

  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = newsletterEmail.value.trim();
    if (email) {
      showToast(`<i class="lucide-check-circle"></i> Successfully subscribed: ${email}`);
      newsletterEmail.value = '';
    }
  });

  function showToast(message) {
    // Check if toast already exists
    let toast = document.querySelector('.toast-notification');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'toast-notification';
      document.body.appendChild(toast);
    }
    
    toast.innerHTML = message;
    
    // Add show class
    setTimeout(() => {
      toast.classList.add('show');
    }, 10);

    // Hide after 3 seconds
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  }

  // 7. Interactive Feature Cards: Follow Mouse glow
  const featureCards = document.querySelectorAll('.feature-card');
  featureCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--x', `${x}px`);
      card.style.setProperty('--y', `${y}px`);
    });
  });

});
