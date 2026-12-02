/* كتالوج الخدمات + حقول كل خدمة. الأيقونات: مسارات SVG على شبكة 24×24 */
(function () {
  var TYPES = ['إصدار جديد', 'تجديد', 'تعديل', 'استفسار / أخرى'];
  var entity = { id: 'entity', label: 'اسم المنشأة', type: 'text' };
  var city = { id: 'city', label: 'المدينة / الحي', type: 'text' };
  var staff = { id: 'staff', label: 'عدد العاملين', type: 'text' };
  var persons = { id: 'persons', label: 'عدد الأشخاص', type: 'text' };
  window.HJ_SERVICES = [
    { id: 'municipality', name: 'البلدية', sub: 'إصدار وتجديد الرخص', types: TYPES,
      icon: '<path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6"/>',
      extra: [{ id: 'activity', label: 'اسم النشاط', type: 'text' }, city] },
    { id: 'cleaning', name: 'عقود النظافة', sub: 'البلدية', types: TYPES,
      icon: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/><path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5"/>',
      extra: [entity, city] },
    { id: 'safety', name: 'تقرير فني وشهادة سلامة', sub: 'اشتراطات السلامة', types: TYPES,
      icon: '<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z"/><path d="M9 12l2 2 4-4"/>',
      extra: [{ id: 'facility', label: 'نوع المنشأة', type: 'text' }, city] },
    { id: 'civildefense', name: 'الدفاع المدني', sub: 'التراخيص والمعاينة', types: TYPES,
      icon: '<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 2.5 2 2.5C11 9 11 6 12 3z"/>',
      extra: [{ id: 'facility', label: 'نوع المنشأة', type: 'text' }, city] },
    { id: 'passports', name: 'الجوازات', sub: 'خدمات الجوازات', types: TYPES,
      icon: '<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M9 16h6"/>',
      extra: [persons] },
    { id: 'qiwa', name: 'مكتب العمل — قوى', sub: 'منصة قوى', types: TYPES,
      icon: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
      extra: [entity, staff] },
    { id: 'zatca', name: 'الزكاة والضريبة', sub: 'الزكاة والضريبة والجمارك', types: TYPES,
      icon: '<circle cx="12" cy="12" r="9"/><path d="M9 15l6-6"/><circle cx="9.5" cy="9.5" r="1"/><circle cx="14.5" cy="14.5" r="1"/>',
      extra: [entity] },
    { id: 'gosi', name: 'التأمينات الاجتماعية', sub: 'التسجيل والاشتراكات', types: TYPES,
      icon: '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14.5c2.5 0 4.5 2 4.5 4.5"/>',
      extra: [entity, staff] },
    { id: 'mudad', name: 'مدد وحماية الأجور', sub: 'منصة مدد', types: TYPES,
      icon: '<rect x="3" y="6" width="18" height="14" rx="2"/><path d="M3 10h18"/><circle cx="16.5" cy="15" r="1"/>',
      extra: [entity, staff] },
    { id: 'medical', name: 'التأمين الطبي', sub: 'الوثائق والتجديد', types: TYPES,
      icon: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8v8M8 12h8"/>',
      extra: [{ id: 'persons', label: 'عدد المؤمَّن عليهم', type: 'text' }] },
    { id: 'motor', name: 'تأمين السيارات', sub: 'الوثائق والتجديد', types: TYPES,
      icon: '<path d="M4 17v-4l2-4h12l2 4v4z"/><path d="M4 13h16"/><circle cx="7.5" cy="17" r="1.5"/><circle cx="16.5" cy="17" r="1.5"/>',
      extra: [{ id: 'cover', label: 'نوع التغطية', type: 'select', options: ['شامل', 'ضد الغير', 'لا أعلم'] },
              { id: 'vehicle', label: 'نوع المركبة', type: 'text' }] }
  ];
  window.HJ_STATUS = {
    received:  { label: 'تم استلام الطلب',        cls: 'chip-idle' },
    reviewing: { label: 'قيد المراجعة',           cls: 'chip-wait' },
    progress:  { label: 'قيد المتابعة مع الجهة',  cls: 'chip-wait' },
    awaiting:  { label: 'بانتظار مستندات منك',    cls: 'chip-bad' },
    done:      { label: 'مكتمل',                  cls: 'chip-ok' },
    cancelled: { label: 'ملغى',                   cls: 'chip-bad' }
  };
  window.HJ_STEPS = ['received', 'reviewing', 'progress', 'done'];
})();
