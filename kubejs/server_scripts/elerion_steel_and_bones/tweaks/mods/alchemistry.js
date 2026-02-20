ServerEvents.recipes(e => {
    e.remove({id: 'alchemistry:reactor_casing'});
    e.shaped('alchemistry:reactor_casing', [
        'ABA',
        'BCB',
        'ABA'
    ],
    {
        A: 'modern_industrialization:nuclear_alloy_large_plate',
        B: 'modern_industrialization:platinum_plate',
        C: 'modern_industrialization:hssg_plate'
    })

    e.remove({id: 'alchemistry:fusion_core'});
    e.shaped('alchemistry:fusion_core', [
        'ABA',
        'ACA',
        'ABA'
    ],
    {
        A: 'modern_industrialization:lead_block',
        B: 'modern_industrialization:nuclear_alloy_large_plate',
        C: 'modern_industrialization:uranium_fuel_rod'
    })

    e.remove({id: 'alchemistry:fission_core'});
    e.shaped('alchemistry:fission_core', [
        'ABA',
        'ACA',
        'ABA'
    ],
    {
        A: 'chemlib:yttrium_ingot',
        B: 'modern_industrialization:yttrium_block',
        C: 'modern_industrialization:hsse_plate'
    })

    e.remove({id: 'alchemistry:reactor_input'});
    e.remove({id: 'alchemistry:reactor_output'});
    e.remove({id: 'alchemistry:reactor_energy'});
})