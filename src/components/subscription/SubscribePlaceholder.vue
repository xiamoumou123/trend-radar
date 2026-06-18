<script setup lang="ts">
</script>

<template>
  <section class="subscribe">
    <div class="content">
      <div class="header">
        <h2>订阅简报</h2>
        <span class="badge">待实现</span>
      </div>
      <p class="hint">
        订阅功能当前标记为待实现，后续如有需求再进行开发。当前版本仅展示入口位置，不保存任何信息。
      </p>
      <div class="placeholder-form">
        <input type="email" placeholder="your@email.com" disabled />
        <select disabled>
          <option>每周</option>
        </select>
        <button type="button" disabled>提交订阅</button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.subscribe {
  margin-top: 48px;
  padding: 28px;
  background: var(--bg2);
  border: 1px dashed var(--rule);
  border-radius: 10px;
  opacity: 0.75;
}

.content {
  max-width: 640px;
}

.header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
}

.header h2 {
  font-size: 20px;
  font-weight: 700;
  margin: 0;
  color: var(--ink);
}

.badge {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--muted);
  background: rgba(148, 163, 184, 0.15);
  padding: 2px 10px;
  border-radius: 999px;
  border: 1px solid var(--rule);
}

.hint {
  color: var(--muted);
  font-size: 13px;
  margin: 0 0 16px;
}

.placeholder-form {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.placeholder-form input,
.placeholder-form select {
  padding: 8px 12px;
  background: var(--bg);
  color: var(--muted);
  border: 1px solid var(--rule);
  border-radius: 6px;
  font-size: 14px;
  flex: 1;
  min-width: 160px;
  cursor: not-allowed;
}

.placeholder-form button {
  padding: 8px 20px;
  background: var(--rule);
  color: var(--muted);
  border-radius: 6px;
  font-size: 14px;
  font-weight: 600;
  cursor: not-allowed;
}
</style>
