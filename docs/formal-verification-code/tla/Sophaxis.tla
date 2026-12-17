---------------------------- MODULE Sophaxis ----------------------------
(* Overlay publication workflow abstracted from the correspondence table.
   Check with TLC (TLA+ tools) using Sophaxis.cfg. *)
VARIABLES doi, orcid, moderated, published, retained
vars == <<doi, orcid, moderated, published, retained>>

Init == doi = FALSE /\ orcid = FALSE /\ moderated = FALSE
        /\ published = FALSE /\ retained = FALSE

AddDoi       == ~doi       /\ doi' = TRUE       /\ UNCHANGED <<orcid, moderated, published, retained>>
AddOrcid     == ~orcid     /\ orcid' = TRUE     /\ UNCHANGED <<doi, moderated, published, retained>>
Moderate     == ~moderated /\ moderated' = TRUE /\ UNCHANGED <<doi, orcid, published, retained>>
Publish      == doi /\ orcid /\ moderated /\ ~published
                /\ published' = TRUE /\ UNCHANGED <<doi, orcid, moderated, retained>>

Next == AddDoi \/ AddOrcid \/ Moderate \/ Publish
Spec == Init /\ [][Next]_vars

TypeOK == doi \in BOOLEAN /\ orcid \in BOOLEAN /\ moderated \in BOOLEAN
          /\ published \in BOOLEAN /\ retained \in BOOLEAN
PublishedImpliesGates == published => (doi /\ orcid /\ moderated)
NeverRetained == ~retained
=============================================================================
