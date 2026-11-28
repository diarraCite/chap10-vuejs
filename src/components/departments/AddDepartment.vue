<template>
    <main>
        <form>
            <div class="mb-3">
                <label for="nom" class="form-label">Nom du departement</label>
                <input type="text" class="form-control" id="nom" name="nom">
            </div>
            <div class="mb-3">
                <label for="histoire" class="form-label">Histoire</label>
                <input type="text" class="form-control" id="histoire" name="histoire">
            </div>
            <div class="mb-3">
                <label for="histoire" class="form-label">Image</label>
                <input type="file" class="form-control" id="image" name="image">
            </div>
            <button type="submit" class="btn btn-primary">Soumettre</button>
        </form>
    </main>
</template>

<script setup>
import { ref } from 'vue';

const feature = ref();
</script>

<style lang="css" scoped></style>