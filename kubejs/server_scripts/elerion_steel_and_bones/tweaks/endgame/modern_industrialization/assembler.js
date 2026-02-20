ServerEvents.recipes(e => {
    let assembler = (id, eu, duration, item_inputs, item_outputs, fluid_inputs, fluid_outputs) => {
        let newRecipe = {
            type: "modern_industrialization:assembler",
            eu: eu,
            duration: duration
        }

        if (item_inputs)
            newRecipe['item_inputs'] = item_inputs;
        if (item_outputs)
            newRecipe['item_outputs'] = item_outputs;
        if (fluid_inputs)
            newRecipe['fluid_inputs'] = fluid_inputs;
        if (fluid_outputs)
            newRecipe['fluid_outputs'] = fluid_outputs;

        e.custom(newRecipe).id(id);
    }

    // -- Advanced Crafting Table -- //
    assembler(
        "elerion_blood_and_steel:assembler/advanced_crafting_table",
        2048,
        3950,
        [
            { amount: 64, item: 'avaritia:double_compressed_crafting_table' },
            { amount: 64, item: 'modern_industrialization:robot_arm' },
            { amount: 4, item: 'modern_industrialization:quantum_circuit' },
            { amount: 16, item: 'techreborn:superconductor' },
            { amount: 16, item: 'ae2:molecular_assembler' },
            { amount: 4, item: 'ad_astra:ostrum_plate' },
            { amount: 4, item: 'modern_industrialization:tungstensteel_rod' },
            { amount: 4, item: 'ae2:pattern_provider' },
            { amount: 1, item: 'ae2:item_storage_cell_64k' },
        ],  
        [ { amount: 1, item: 'artis:advanced_crafting_table' } ]
    );

    // -- Advanced Crafting Table -- //
    assembler(
        "elerion_blood_and_steel:statech/space_probe",
        512,
        60,
        [
            { amount: 1, item: 'modern_industrialization:superconductor_cable' },
            { amount: 1, item: 'modern_industrialization:hssg_plate' },
            { amount: 2, item: 'modern_industrialization:superconductor_plate' },
            { amount: 4, item: 'modern_industrialization:annealed_copper_plate' }
        ],  
        [ { amount: 1, item: 'kubejs:space_probe' } ]
    );

    assembler(
        "elerion_blood_and_steel:alchemistry/reactor_energy",
        2048,
        600,
        [
            { amount: 1, item: 'modern_industrialization:ev_energy_input_hatch' },
            { amount: 1, item: 'modern_industrialization:ev_energy_output_hatch' },
            { amount: 2, item: 'alchemistry:reactor_casing' },
            { amount: 2, item: 'modern_industrialization:superconductor_cable' }
        ],  
        [ { amount: 1, item: 'alchemistry:reactor_energy' } ]
    );

    assembler(
        "elerion_blood_and_steel:alchemistry/reactor_input",
        2048,
        600,
        [
            { amount: 1, item: 'modern_industrialization:highly_advanced_item_input_hatch' },
            { amount: 1, item: 'alchemistry:reactor_casing' }
        ],  
        [ { amount: 1, item: 'alchemistry:reactor_input' } ]
    );

    assembler(
        "elerion_blood_and_steel:alchemistry/reactor_output",
        2048,
        600,
        [
            { amount: 1, item: 'modern_industrialization:highly_advanced_item_output_hatch' },
            { amount: 1, item: 'alchemistry:reactor_casing' }
        ],  
        [ { amount: 1, item: 'alchemistry:reactor_output' } ]
    );
});