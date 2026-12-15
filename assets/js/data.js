/* Single source of truth. null = waiting for confirmed information.
   selling:false hides every "Add to bag" and collects emails instead. Set to true only after the FSSAI licence and stock are in place. */
window.PL = {
  selling: false, launch: 'September 2027', subscribe: '15%',
  products: [
    { id:'cm', name:'Calm', line:'For the evening', cat:'Evening', format:'30 gummies', live:true, color:'#8F88BC', tint:'#E5E3F0', closeup:'Saffron-coloured pebble gummy',
      about:'A melatonin-free gummy with L-theanine and saffron extract. Helps you unwind.',
      when:'Evening', use:'Everyday use', melatonin:'None',
      facts:[['L-theanine','200 mg'],['Saffron extract','28 mg'],['Vitamin B6',null]], per:'1 gummy',
      other:'Vegan pectin base. The exact list comes with the final recipe.', directions:'Take 1 gummy in the evening. Suitable for everyday use. Adults only.', warnings:['Keep out of reach of children.'],
      packs:[[1,499],[2,899],[3,1249]] },
    { id:'sl', name:'Sleep', line:'For bedtime', cat:'Evening', format:'30 gummies', live:true, color:'#3B4780', tint:'#DCE0EE', closeup:'Lavender pebble gummy',
      about:'The Calm formula with 2 mg of melatonin. A low dose that supports your natural sleep-wake rhythm.',
      when:'Bedtime', use:'Occasional use', melatonin:'2 mg',
      facts:[['L-theanine','200 mg'],['Saffron extract','28 mg'],['Vitamin B6',null],['Melatonin','2 mg']], per:'1 gummy',
      other:'Vegan pectin base. The exact list comes with the final recipe.', directions:'Take 1 gummy at bedtime. For occasional use. Adults only.', warnings:['Not for medicinal use.','Not for children or pregnant women.','Do not drive after taking.','Keep out of reach of children.'],
      packs:[[1,499],[2,899],[3,1249]] },
    { id:'nr', name:'Night Repair', line:'A warm drink at bedtime', cat:'Evening', format:'Powder sachets', live:false, color:'#75495F', tint:'#EDE2E7', closeup:'Single sachet',
      about:'A powder sachet with glycine, collagen peptides, magnesium and vitamin C. Mix it into warm water.',
      when:'Bedtime', use:null, melatonin:'None',
      facts:[['Glycine','3 g'],['Collagen peptides','5 g'],['Magnesium (from bisglycinate)','about 100 mg'],['Vitamin C','40 mg']], per:'1 sachet',
      other:null, directions:'Mix 1 sachet in warm water at bedtime.', warnings:['Keep out of reach of children.'], packs:null },
    { id:'tc', name:'Theanine + CoQ10', line:'Two ingredients, one capsule', cat:'Capsules', format:'60 capsules', live:false, color:'#C98645', tint:'#F3E7D8', closeup:'Two-tone capsule',
      about:'L-theanine and ubiquinol, the reduced form of CoQ10, together in one capsule.',
      facts:[['L-theanine','200 mg'],['Ubiquinol','100 mg']], per:'1 capsule',
      other:'Microcrystalline cellulose, calcium palmitate, silicon dioxide. HPMC capsule shell.', directions:null, warnings:null, packs:null },
    { id:'lt', name:'L-Theanine', line:'One focused ingredient', cat:'Capsules', format:'60 capsules', live:false, color:'#3F6F59', tint:'#DDE8E1', closeup:'White capsule',
      about:'An amino acid found mainly in green tea, in a plain capsule.',
      facts:[['L-theanine','200 mg']], per:'1 capsule',
      other:'Microcrystalline cellulose, magnesium stearate, silicon dioxide. HPMC capsule shell.', directions:null, warnings:null, packs:null }
  ]
};
