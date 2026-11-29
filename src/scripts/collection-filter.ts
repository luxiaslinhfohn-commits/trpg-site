/**
 * 通用集合筛选。约定：
 * - 按钮组容器带 data-filter-group="<scope>"（如 campaign / module / category）。
 * - 组内按钮带 data-value="<值>"，其中 all 表示全部。
 * - 被筛选项带 data-filterable，并用 data-<scope>="值 值2"（空格分隔）。
 *
 * 空值的含义默认为「共通」：该维度下永远显示。若某个维度要求必须命中
 * （例如战报的模组归属：没写模组的战报不该在每个模组里都冒出来），
 * 在元素上加 data-filter-required="<scope>[,<scope>]"，该维度下空值即隐藏。
 *
 * 多个维度取交集。
 */
export function initCollectionFilter(root: ParentNode = document): void {
  const groups = Array.from(root.querySelectorAll<HTMLElement>('[data-filter-group]'));
  const items = Array.from(root.querySelectorAll<HTMLElement>('[data-filterable]'));
  if (groups.length === 0 || items.length === 0) return;

  // 同一个页面可能被多个组件各自引入一次，只让第一个实例接管整页。
  if (groups.some((group) => group.dataset.filterReady === '1')) return;
  groups.forEach((group) => {
    group.dataset.filterReady = '1';
  });

  const state: Record<string, string> = {};

  const apply = () => {
    items.forEach((el) => {
      let show = true;
      const required = (el.getAttribute('data-filter-required') ?? '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      for (const scope in state) {
        const value = state[scope];
        if (!value || value === 'all') continue;
        const attr = el.getAttribute('data-' + scope) ?? '';
        const values = attr.split(/\s+/).filter(Boolean);
        if (values.length === 0) {
          if (required.includes(scope)) {
            show = false;
            break;
          }
          continue; // 共通：该维度不限定
        }
        if (!values.includes(value)) {
          show = false;
          break;
        }
      }
      el.hidden = !show;
    });
  };

  groups.forEach((group) => {
    const scope = group.getAttribute('data-filter-group');
    if (!scope) return;
    state[scope] = 'all';
    const buttons = Array.from(group.querySelectorAll<HTMLButtonElement>('[data-value]'));
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        state[scope] = btn.getAttribute('data-value') ?? 'all';
        buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        apply();
      });
    });
  });
}
