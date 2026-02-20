ServerEvents.recipes(e => {
    e.remove({id: 'modern_industrialization:quantum_sword'})
    e.custom(
        {
            "type": "artis:advanced_crafting_table_shaped",
            "pattern": [
              "   II",
              "  GHI",
              " EFG ",
              "CDE  ",
              "AB   "
            ],
            "key": {
              "A": {
                "item": 'doom:cruciblesword_closed'
              },
              "B": {
                "item": 'modern_industrialization:superconductor_wire'
              },
              "C": {
                "item": 'modern_industrialization:superconductor_wire'
              },
              "D": {
                "item": 'modern_industrialization:hsss_rod'
              },
              "E": {
                "item": 'ae2:quantum_entangled_singularity'
              },
              "F": {
                "item": 'modern_industrialization:platinum_fine_wire'
              },
              "G": {
                "item": 'modern_industrialization:quantum_upgrade'
              },
              "H": {
                "item": 'doom:darklordcrucible'
              },
              "I": {
                "item": 'techreborn:nanosaber'
              }
            },
            "result": {
              "item": "modern_industrialization:quantum_sword",
              "count": 1
            }
        }
    )

    e.remove({id: 'modern_industrialization:quantum_boots'})
    e.custom(
        {
            "type": "artis:advanced_crafting_table_shaped",
            "pattern": [
              "     ",
              "     ",
              " FEF ",
              "HGDGH",
              "ABCBI"
            ],
            "key": {
              "A": {
                "item": 'modern_industrialization:electrum_wire'
              },
              "B": {
                "item": 'techreborn:quantum_solar_panel'
              },
              "C": {
                "item": 'techreborn:quantum_boots'
              },
              "D": {
                "item": 'travellersbootsreloaded:travellers_boots_tier5'
              },
              "E": {
                "item": 'ad_astra:jet_suit_boots'
              },
              "F": {
                "item": 'techreborn:lapotronic_orb'
              },
              "G": {
                "item": 'modern_industrialization:quantum_upgrade'
              },
              "H": {
                "item": 'ae2:quantum_entangled_singularity'
              },
              "I": {
                "item": 'modern_industrialization:superconductor_wire'
              }
            },
            "result": {
              "item": "modern_industrialization:quantum_boots",
              "count": 1
            }
        }
    )

    e.remove({id: 'modern_industrialization:quantum_leggings'})
    e.custom(
        {
            "type": "artis:advanced_crafting_table_shaped",
            "pattern": [
              "AFEFH",
              "AGCGH",
              "ABDBH",
              "A   H",
              "A   H"
            ],
            "key": {
              "A": {
                "item": 'modern_industrialization:electrum_wire'
              },
              "B": {
                "item": 'doom:argent_plate'
              },
              "C": {
                "item": 'techreborn:quantum_leggings'
              },
              "D": {
                "item": 'ae2:quantum_entangled_singularity'
              },
              "E": {
                "item": 'ad_astra:jet_suit_pants'
              },
              "F": {
                "item": 'techreborn:lapotronic_orb'
              },
              "G": {
                "item": 'modern_industrialization:quantum_upgrade'
              },
              "H": {
                "item": 'modern_industrialization:superconductor_wire'
              }
            },
            "result": {
              "item": "modern_industrialization:quantum_leggings",
              "count": 1
            }
        }
    )

    e.remove({id: 'modern_industrialization:quantum_chestplate'})
    e.custom(
        {
            "type": "artis:advanced_crafting_table_shaped",
            "pattern": [
              " AEI ",
              "ABCBI",
              " AFI ",
              " AGI ",
              "  H  "
            ],
            "key": {
              "A": {
                "item": 'modern_industrialization:electrum_wire'
              },
              "B": {
                "item": 'doom:invisiblesphere'
              },
              "C": {
                "item": 'techreborn:quantum_chestplate'
              },
              "E": {
                "item": 'ad_astra:jet_suit'
              },
              "F": {
                "item": 'better_batpack:batpack128'
              },
              "G": {
                "item": 'modern_industrialization:quantum_upgrade'
              },
              "H": {
                "item": 'ae2:quantum_entangled_singularity'
              },
              "I": {
                "item": 'modern_industrialization:superconductor_wire'
              }
            },
            "result": {
              "item": "modern_industrialization:quantum_chestplate",
              "count": 1
            }
        }
    )

    e.remove({id: 'modern_industrialization:quantum_helmet'})
    e.custom(
        {
            "type": "artis:advanced_crafting_table_shaped",
            "pattern": [
              " ABI ",
              "ADEDI",
              "AGCGI",
              " HFH ",
              "     "
            ],
            "key": {
              "A": {
                "item": 'modern_industrialization:electrum_wire'
              },
              "B": {
                "item": 'techreborn:quantum_solar_panel'
              },
              "C": {
                "item": 'techreborn:quantum_helmet'
              },
              "D": {
                "item": 'doom:argent_plate'
              },
              "E": {
                "item": 'ad_astra:jet_suit_helmet'
              },
              "F": {
                "item": 'create:goggles'
              },
              "G": {
                "item": 'modern_industrialization:quantum_upgrade'
              },
              "H": {
                "item": 'ae2:quantum_entangled_singularity'
              },
              "I": {
                "item": 'modern_industrialization:superconductor_wire'
              }
            },
            "result": {
              "item": "modern_industrialization:quantum_helmet",
              "count": 1
            }
        }
    )
})