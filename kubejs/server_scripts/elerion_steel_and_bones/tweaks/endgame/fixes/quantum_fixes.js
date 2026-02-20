// priority: 10

ServerEvents.recipes(e => {
    e.remove({id: 'techreborn:crafting_table/parts/data_storage_chip'});
    
    e.shaped('2x techreborn:data_storage_chip', [
        'CBC',
        'BAB',
        'CBC'
    ],
    {
        A: 'modern_industrialization:iridium_plate',
        B: 'techreborn:data_storage_core',
        C: 'modern_industrialization:digital_circuit'
    })
    .id('elerion_steel_and_bones/tech/data_storage_chip');

    e.remove({id: 'techreborn:crafting_table/parts/energy_flow_chip'});
    
    e.shaped('3x techreborn:energy_flow_chip', [
        'CBC',
        'BAB',
        'CBC'
    ],
    {
        A: 'modern_industrialization:superconductor_plate',
        B: 'techreborn:lapotron_crystal',
        C: 'modern_industrialization:digital_circuit'
    })
    .id('elerion_steel_and_bones/tech/energy_flow_chip');

    e.remove({id: 'modern_industrialization:electric_age/hull/quantum_machine_hull_asbl'});
    e.remove({id: 'modern_industrialization:assembler_generated/electric_age/hull/quantum_machine_hull'});

    e.shaped('modern_industrialization:quantum_machine_hull', [
        'ABA',
        'DCD',
        'EEE'
    ],
    {
        A: 'modern_industrialization:iridium_plate',
        B: 'modern_industrialization:quantum_circuit',
        C: 'modern_industrialization:chemically_inert_hsse_casing',
        D: 'modern_industrialization:plutonium_battery',
        E: 'modern_industrialization:superconductor_cable'
    })

    e.shaped('modern_industrialization:replicator', [
        'ABA',
        'DCF',
        'AEA'
    ],
    {
        A: 'modern_industrialization:iridium_plate',
        B: 'modern_industrialization:quantum_circuit',
        C: 'modern_industrialization:quantum_machine_hull',
        D: 'modern_industrialization:quantum_barrel',
        F: 'modern_industrialization:quantum_tank',
        E: 'modern_industrialization:superconductor_cable'
    })

    e.remove({id: 'techreborn:crafting_table/machine/adjustable_su'});
    e.shaped('techreborn:adjustable_su', [
        'CCC',
        'ABA',
        'CCC'
    ],
    {
        A: 'modern_industrialization:highly_advanced_machine_hull',
        B: 'modern_industrialization:ev_superconductor_transformer',
        C: 'techreborn:lapotron_crystal'
    })
});