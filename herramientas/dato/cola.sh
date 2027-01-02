#!/bin/bash
# cola.sh slug hora ... : sube y programa uno a uno, esperando a que termine cada run
while [ $# -gt 1 ]; do s=$1; h=$2; shift 2
  gh api -X POST repos/albigomez-debug/auraskill-shorts/actions/workflows/cola_animados.yml/dispatches -f ref=claude/project-thread-pedgbi -f "inputs[proyecto]=$s-remotion" -f "inputs[hora]=$h"; sleep 20
  id=$(gh api "repos/albigomez-debug/auraskill-shorts/actions/workflows/cola_animados.yml/runs?per_page=1" --jq '.workflow_runs[0].id')
  for i in $(seq 1 40); do st=$(gh api repos/albigomez-debug/auraskill-shorts/actions/runs/$id --jq '.status+" "+(.conclusion//"")'); [[ $st == completed* ]] && break; sleep 15; done
  echo "$s $h $st"
done
