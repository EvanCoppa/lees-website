<script>
  let { services } = $props();
  let open = $state(false);
  let servicesOpen = $state(false);

  const toggle = () => (open = !open);
  const close = () => {
    open = false;
    servicesOpen = false;
  };
</script>

<nav class="desktop">
  <a href="/#about">About</a>
  <button
    class="services-trigger"
    class:active={servicesOpen}
    onmouseenter={() => (servicesOpen = true)}
    onmouseleave={() => (servicesOpen = false)}
    onfocus={() => (servicesOpen = true)}
    onblur={() => (servicesOpen = false)}
    aria-haspopup="true"
    aria-expanded={servicesOpen}
  >
    Services
    {#if servicesOpen}
      <div
        class="flyout"
        onmouseenter={() => (servicesOpen = true)}
        onmouseleave={() => (servicesOpen = false)}
        role="menu"
        tabindex="-1"
      >
        {#each services as s}
          <a href={s.href} role="menuitem">{s.label}</a>
        {/each}
      </div>
    {/if}
  </button>
  <a href="/experience">Experience</a>
  <a href="/insurance">Insurance</a>
  <a href="/urgent-care">Emergency</a>
</nav>

<button class="hamburger" aria-label="Open menu" onclick={toggle}>
  <span></span>
  <span></span>
</button>

{#if open}
  <div class="drawer" role="dialog" aria-modal="true">
    <button class="close" aria-label="Close menu" onclick={close}>×</button>
    <div class="drawer-inner">
      <a href="/" onclick={close}>Home</a>
      <a href="/experience" onclick={close}>The MEMI Experience</a>
      <span class="drawer-label">Services</span>
      {#each services as s}
        <a class="indent" href={s.href} onclick={close}>{s.label}</a>
      {/each}
      <a href="/insurance" onclick={close}>Insurance</a>
      <a href="/urgent-care" onclick={close}>Emergency</a>
      <a class="drawer-cta" href="#book" onclick={close}>Book a Consultation</a>
    </div>
  </div>
{/if}

<style>
  .desktop {
    display: inline-flex;
    align-items: center;
    gap: 36px;
    font-size: 11px;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    font-weight: 500;
    color: var(--ink);
  }

  .desktop a {
    color: var(--ink);
  }

  .services-trigger {
    position: relative;
    color: var(--ink);
    font: inherit;
    letter-spacing: inherit;
    text-transform: inherit;
    padding: 6px 0;
  }

  .services-trigger.active {
    opacity: 0.7;
  }

  .flyout {
    position: absolute;
    top: 100%;
    left: 50%;
    transform: translateX(-50%);
    margin-top: 18px;
    background: var(--bg);
    border: 1px solid var(--rule);
    padding: 16px 22px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    text-align: left;
    min-width: 240px;
    box-shadow: 0 16px 40px -24px rgba(27, 24, 21, 0.2);
  }

  .flyout::before {
    content: "";
    position: absolute;
    top: -18px;
    left: 0;
    right: 0;
    height: 18px;
  }

  .flyout a {
    font-family: var(--font-body);
    font-size: 11px;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: var(--ink-soft);
    white-space: nowrap;
  }

  .hamburger {
    display: none;
    flex-direction: column;
    gap: 5px;
    padding: 10px 0;
  }
  .hamburger span {
    display: block;
    width: 26px;
    height: 1px;
    background: var(--ink);
  }

  .drawer {
    position: fixed;
    inset: 0;
    background: var(--bg);
    z-index: 100;
    overflow-y: auto;
  }

  .close {
    position: absolute;
    top: 14px;
    right: 22px;
    font-size: 32px;
    line-height: 1;
    color: var(--ink);
  }

  .drawer-inner {
    padding: 80px 32px 64px;
    display: flex;
    flex-direction: column;
    gap: 22px;
    font-family: var(--font-display);
    font-size: 24px;
  }

  .drawer-inner a {
    color: var(--ink);
  }

  .drawer-label {
    font-family: var(--font-body);
    font-size: 11px;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--ink-faint);
    margin-top: 18px;
  }

  .indent {
    font-size: 18px;
    padding-left: 12px;
  }

  .drawer-cta {
    margin-top: 24px;
    align-self: flex-start;
    border: 1px solid var(--ink);
    padding: 12px 22px;
    font-family: var(--font-body);
    font-size: 11px;
    letter-spacing: 0.18em;
    text-transform: uppercase;
  }

  @media (max-width: 720px) {
    .desktop {
      display: none;
    }
    .hamburger {
      display: inline-flex;
      justify-self: end;
    }
  }
</style>
