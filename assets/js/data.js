/* Single source of truth. null = waiting for confirmed information.
   selling:false hides every "Add to bag" and collects emails instead. Set to true only after the FSSAI licence and stock are in place. */
window.PL = {
  selling: false, launch: 'September 2027', subscribe: '15%',
  products: [
    { id:'cm', sell:["Helps you unwind, with no melatonin", "200 mg of L-theanine and 28 mg of saffron extract in 1 gummy", "Suitable for everyday use"], gummies:true, name:'Calm', line:'For the evening', cat:'Evening', format:'30 gummies', live:true, color:'#8F88BC', tint:'#ECECF0',
      about:'A melatonin-free gummy with L-theanine and saffron extract. Helps you unwind.',
      when:'Evening', use:'Everyday use', melatonin:'None',
      facts:[['L-theanine','200 mg'],['Saffron extract','28 mg'],['Vitamin B6',null]], per:'1 gummy',
      other:'Vegan pectin base. The exact list comes with the final recipe.', directions:'Take 1 gummy in the evening. Suitable for everyday use. Adults only.', warnings:['Keep out of reach of children.'],
      packs:[[1,499],[2,899],[3,1249]] },
    { id:'sl', sell:["Supports your natural sleep-wake rhythm", "2 mg of melatonin, a low dose", "1 gummy at bedtime, for occasional use"], gummies:true, name:'Sleep', line:'For bedtime', cat:'Evening', format:'30 gummies', live:true, color:'#3B4780', tint:'#ECECF0',
      about:'The Calm formula with 2 mg of melatonin. A low dose that supports your natural sleep-wake rhythm.',
      when:'Bedtime', use:'Occasional use', melatonin:'2 mg',
      facts:[['L-theanine','200 mg'],['Saffron extract','28 mg'],['Vitamin B6',null],['Melatonin','2 mg']], per:'1 gummy',
      other:'Vegan pectin base. The exact list comes with the final recipe.', directions:'Take 1 gummy at bedtime. For occasional use. Adults only.', warnings:['Not for medicinal use.','Not for children or pregnant women.','Do not drive after taking.','Keep out of reach of children.'],
      packs:[[1,499],[2,899],[3,1249]] },
    { id:'nr', sell:["3 g of glycine and 5 g of collagen peptides in 1 sachet", "With magnesium and vitamin C", "A warm drink to end the day"], gummies:true, name:'Night Repair', line:'A warm drink at bedtime', cat:'Evening', format:'Powder sachets', live:false, color:'#75495F', tint:'#ECECF0',
      about:'A powder sachet with glycine, collagen peptides, magnesium and vitamin C. Mix it into warm water.',
      when:'Bedtime', use:null, melatonin:'None',
      facts:[['Glycine','3 g'],['Collagen peptides','5 g'],['Magnesium (from bisglycinate)','about 100 mg'],['Vitamin C','40 mg']], per:'1 sachet',
      other:null, directions:'Mix 1 sachet in warm water at bedtime.', warnings:['Keep out of reach of children.'], packs:null },
    { id:'tc', sell:["200 mg of L-theanine and 100 mg of ubiquinol", "Two ingredients in one capsule", "60 vegetarian capsules"], name:'Theanine + CoQ10', line:'Two ingredients, one capsule', cat:'Supplements', format:'60 capsules', live:false, color:'#C98645', tint:'#ECECF0',
      about:'L-theanine and ubiquinol, the reduced form of CoQ10, together in one capsule.',
      facts:[['L-theanine','200 mg'],['Ubiquinol','100 mg']], per:'1 capsule',
      other:'Microcrystalline cellulose, calcium palmitate, silicon dioxide. HPMC capsule shell.', directions:null, warnings:null, packs:null },
    { id:'lt', sell:["200 mg of L-theanine in each capsule", "One active ingredient", "60 vegetarian capsules"], name:'L-Theanine', line:'One focused ingredient', cat:'Supplements', format:'60 capsules', live:false, color:'#3F6F59', tint:'#ECECF0',
      about:'An amino acid found mainly in green tea, in a plain capsule.',
      facts:[['L-theanine','200 mg']], per:'1 capsule',
      other:'Microcrystalline cellulose, magnesium stearate, silicon dioxide. HPMC capsule shell.', directions:null, warnings:null, packs:null },
    { id:'cq', name:'CoQ10', line:'Coenzyme Q10', cat:'Supplements', format:null, live:false, color:'#C7683C', tint:'#ECECF0', about:'CoQ10 in a simple daily format.', facts:[['CoQ10',null]], per:null, other:null, directions:null, warnings:null, packs:null },
    { id:'gl', name:'Glycine', line:'Amino acid', cat:'Supplements', format:null, live:false, color:'#8DA7A1', tint:'#ECECF0', about:'Glycine, an amino acid, on its own.', facts:[['Glycine',null]], per:null, other:null, directions:null, warnings:null, packs:null },
    { id:'nc', name:'NAC', line:'N-acetyl cysteine', cat:'Supplements', format:null, live:false, color:'#BFA44C', tint:'#ECECF0', about:'N-acetyl cysteine, on its own.', facts:[['NAC',null]], per:null, other:null, directions:null, warnings:null, packs:null },
    { id:'db', name:'Dihydroberberine', line:'Berberine derivative', cat:'Supplements', format:null, live:false, color:'#87934B', tint:'#ECECF0', about:'Dihydroberberine, a form derived from berberine.', facts:[['Dihydroberberine',null]], per:null, other:null, directions:null, warnings:null, packs:null },
    { id:'ax', name:'Astaxanthin', line:'Carotenoid', cat:'Supplements', format:null, live:false, color:'#B34A3C', tint:'#ECECF0', about:'Astaxanthin, a red carotenoid.', facts:[['Astaxanthin',null]], per:null, other:null, directions:null, warnings:null, packs:null },
    { id:'ap', name:'Apigenin', line:'Plant flavonoid', cat:'Supplements', format:null, live:false, color:'#CDB06A', tint:'#ECECF0', about:'Apigenin, a flavonoid found in plants such as chamomile.', facts:[['Apigenin',null]], per:null, other:null, directions:null, warnings:null, packs:null },
    { id:'lv', name:'Liposomal Vitamin C', line:'Vitamin C', cat:'Supplements', format:null, live:false, color:'#DD9670', tint:'#ECECF0', about:'Vitamin C in a liposomal form.', facts:[['Liposomal Vitamin C',null]], per:null, other:null, directions:null, warnings:null, packs:null }
  ],
  order: ['cm','sl','nr','lt','cq','tc','gl','nc','db','ax','ap','lv'],
  /* Selling points for products whose formula is not confirmed yet. Give a product its own `sell` list to replace these. */
  sell: ['Made around one active ingredient', 'The full label will be shown here before launch', 'Join the list to hear first'],
  /* Points near the end of the home page. Add a line here to add a point. */
  points: [
    ['Every amount, in full', 'Each active ingredient is listed with its amount, on the label and on the product page.'],
    ['A low dose', 'Sleep has 2 mg of melatonin. Calm has none.'],
    ['A supplement, not a medicine', 'Our products are made to sit alongside a good evening routine.'],
    ['India first', 'We plan to launch in September 2027, starting with Calm and Sleep.']
  ]
};
PL.products = PL.order.map(id => PL.products.find(p => p.id === id));
