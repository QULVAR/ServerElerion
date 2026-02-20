ServerEvents.recipes(e => {
    e.shapeless('chemlib:yttrium_dust', 'modern_industrialization:yttrium_dust').id('yttrium_dust');
    e.shapeless('modern_industrialization:yttrium_dust', 'chemlib:yttrium_dust').id('alternative_yttrium_dust');
})