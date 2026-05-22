#!/bin/bash

for dir in apps/* packages/*; do
  if [ -d "$dir" ]; then
    target="$dir/.gitignore"
    if [ ! -L "$target" ] && [ ! -e "$target" ]; then
      ln -s "$(realpath .gitignore)" "$target"
      echo "Created symlink: $target"
    fi
  fi
done
